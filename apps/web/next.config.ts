import os from 'node:os';
<<<<<<< HEAD
import path from 'node:path';
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
import type { NextConfig } from 'next';

const apiInternalUrl = process.env.API_INTERNAL_URL || 'http://localhost:4000';

function getLocalNetworkHosts(): string[] {
  const hosts = new Set<string>([
    'localhost',
    '127.0.0.1',
    '192.168.*.*',
    '10.*.*.*',
    '172.*.*.*',
    '*.local',
  ]);
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries ?? []) {
      if (entry.family === 'IPv4' && !entry.internal) {
        hosts.add(entry.address);
      }
    }
  }
  return Array.from(hosts);
}

const nextConfig: NextConfig = {
  output: 'standalone',
<<<<<<< HEAD
  outputFileTracingRoot: path.resolve(import.meta.dirname, '../../'),
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: getLocalNetworkHosts(),
  transpilePackages: ['@demandflow/shared', 'three'],
  images: {
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${apiInternalUrl}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
