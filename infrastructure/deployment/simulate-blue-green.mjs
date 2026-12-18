import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function startSlotServer({ color, version, healthy = true, failSmoke = false }) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      if (req.url === '/api/v1/health/ready') {
        const status = healthy ? 200 : 503;
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            success: healthy,
            data: {
              status: healthy ? 'ok' : 'down',
              service: 'demandflow-api',
              version,
              deployColor: color,
            },
          }),
        );
        return;
      }

      if (req.url === '/api/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            success: true,
            data: {
              status: 'ok',
              service: 'demandflow-web',
              version,
              deployColor: color,
            },
          }),
        );
        return;
      }

      if (req.url?.startsWith('/api/v1/health/ping')) {
        if (failSmoke) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: { code: 'SMOKE_FAIL' } }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            success: true,
            data: { version, deployColor: color, database: { echo: 'ok' } },
          }),
        );
        return;
      }

      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`<html><body>DemandFlow Media (${color} / ${version})</body></html>`);
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({
        color,
        version,
        port: typeof addr === 'object' && addr ? addr.port : 0,
        close: () => new Promise((r) => server.close(() => r())),
      });
    });
  });
}

function startIngressProxy(initialPort) {
  let targetPort = initialPort;

  const proxy = http.createServer((req, res) => {
    const upstreamReq = http.request(
      {
        hostname: '127.0.0.1',
        port: targetPort,
        path: req.url,
        method: req.method,
        headers: req.headers,
      },
      (upstreamRes) => {
        res.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.headers);
        upstreamRes.pipe(res);
      },
    );

    upstreamReq.on('error', () => {
      res.writeHead(502);
      res.end('Bad Gateway');
    });

    req.pipe(upstreamReq);
  });

  return new Promise((resolve, reject) => {
    proxy.on('error', reject);
    proxy.listen(0, '127.0.0.1', () => {
      const addr = proxy.address();
      resolve({
        port: typeof addr === 'object' && addr ? addr.port : 0,
        switchTo: (nextPort) => {
          targetPort = nextPort;
        },
        close: () => new Promise((r) => proxy.close(() => r())),
      });
    });
  });
}

async function fetchJson(port, urlPath) {
  const res = await fetch(`http://127.0.0.1:${port}${urlPath}`);
  const body = await res.json();
  return { status: res.status, body };
}

export async function runBlueGreenSimulation() {
  const timeline = [];
  const log = (step) => {
    timeline.push(step);
  };

  // 1. Deploy Version A on Blue
  const blueA = await startSlotServer({ color: 'blue', version: '1.0.0-a' });
  const proxy = await startIngressProxy(blueA.port);
  const initialCheck = await fetchJson(proxy.port, '/api/v1/health/ready');
  log(`1. Deployed Version A (${initialCheck.body.data.version}) on blue`);

  // Start background availability probe to verify zero dropped requests
  let probeFailures = 0;
  let probeSuccesses = 0;
  let probing = true;
  const inFlightProbes = new Set();
  const probeTimer = setInterval(() => {
    if (!probing) return;
    const p = fetch(`http://127.0.0.1:${proxy.port}/api/health`)
      .then((r) => {
        if (r.status === 200) probeSuccesses += 1;
        else probeFailures += 1;
      })
      .catch(() => {
        if (probing) probeFailures += 1;
      })
      .finally(() => {
        inFlightProbes.delete(p);
      });
    inFlightProbes.add(p);
  }, 25);

  const stopProbing = async () => {
    probing = false;
    clearInterval(probeTimer);
    await Promise.allSettled([...inFlightProbes]);
  };

  let greenB = null;
  let blueC = null;
  let blueD = null;

  try {
    // 2. Keep Version A accessible while starting Version B on Green
    const stillA = await fetchJson(proxy.port, '/api/v1/health/ready');
    greenB = await startSlotServer({ color: 'green', version: '1.0.0-b' });
    log(
      `2. Started Version B (${greenB.version}) on green while Version A (${stillA.body.data.version}) served traffic`,
    );

    // 3. Verify Version B directly before switching traffic
    const greenReady = await fetchJson(greenB.port, '/api/v1/health/ready');
    const greenPing = await fetchJson(greenB.port, '/api/v1/health/ping?echo=ok');
    if (greenReady.status !== 200 || greenPing.status !== 200) {
      throw new Error('Version B pre-switch verification failed');
    }
    log('3. Verified Version B readiness + SQL ping internally before switching');

    // 4. Switch proxy traffic to Version B (Blue A stays warm for rollback)
    proxy.switchTo(greenB.port);
    const liveB = await fetchJson(proxy.port, '/api/v1/health/ready');
    if (liveB.body.data.version !== '1.0.0-b') {
      throw new Error('Expected Version B to be live after cutover');
    }
    log(
      `4. Switched traffic to Version B (${liveB.body.data.version}); Blue A kept warm`,
    );

    // 5. Simulate failed pre-switch deployment (unhealthy Version C on Blue)
    await blueA.close();
    blueC = await startSlotServer({
      color: 'blue',
      version: '1.0.0-c-unhealthy',
      healthy: false,
    });
    const checkC = await fetchJson(blueC.port, '/api/v1/health/ready');
    if (checkC.status === 200) {
      throw new Error('Expected unhealthy Version C readiness check to fail');
    }
    await blueC.close();
    blueC = null;
    const stillLiveB = await fetchJson(proxy.port, '/api/v1/health/ready');
    log(
      `5. Aborted unhealthy Version C (status ${checkC.status}) before switch; Version B (${stillLiveB.body.data.version}) remained live`,
    );

    // 6. Simulate post-switch smoke failure (Version D) & automated rollback to Green B
    blueD = await startSlotServer({
      color: 'blue',
      version: '1.0.0-d-bad-smoke',
      healthy: true,
      failSmoke: true,
    });
    proxy.switchTo(blueD.port);
    const smokeD = await fetchJson(proxy.port, '/api/v1/health/ping?echo=ok');
    if (smokeD.status !== 200) {
      // Automated rollback: switch proxy back first, drain briefly, then stop failed slot
      proxy.switchTo(greenB.port);
      await new Promise((r) => setTimeout(r, 40));
      await blueD.close();
      blueD = null;
    }
    const rolledBack = await fetchJson(proxy.port, '/api/v1/health/ready');
    log(
      `6. Post-switch smoke failure triggered automated rollback -> restored Version B (${rolledBack.body.data.version})`,
    );

    await stopProbing();

    return {
      timeline,
      activeVersionAfterCutover: liveB.body.data.version,
      activeVersionAfterRollback: rolledBack.body.data.version,
      probeSuccesses,
      probeFailures,
    };
  } finally {
    await stopProbing();
    await proxy.close();
    await blueA.close().catch(() => undefined);
    if (greenB) await greenB.close().catch(() => undefined);
    if (blueC) await blueC.close().catch(() => undefined);
    if (blueD) await blueD.close().catch(() => undefined);
  }
}

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  runBlueGreenSimulation()
    .then((result) => {
      console.info('[blue-green-sim] Timeline:');
      for (const item of result.timeline) {
        console.info(`  ${item}`);
      }
      console.info(
        `[blue-green-sim] Probes: ${result.probeSuccesses} succeeded, ${result.probeFailures} failed.`,
      );
      if (result.probeFailures > 0) {
        process.exit(1);
      }
    })
    .catch((err) => {
      console.error('[blue-green-sim] Failed:', err);
      process.exit(1);
    });
}
