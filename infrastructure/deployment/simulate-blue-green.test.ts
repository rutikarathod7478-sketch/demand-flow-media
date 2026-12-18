import { describe, expect, it } from 'vitest';
import { runBlueGreenSimulation } from './simulate-blue-green.mjs';

describe('Blue-Green Zero-Downtime Deployment Simulation', () => {
  it('deploys Version A, transitions to Version B, and rolls back on failure with zero dropped requests', async () => {
    const result = await runBlueGreenSimulation();

    expect(result.activeVersionAfterCutover).toBe('1.0.0-b');
    expect(result.activeVersionAfterRollback).toBe('1.0.0-b');
    expect(result.probeSuccesses).toBeGreaterThan(0);
    expect(result.probeFailures).toBe(0);
    expect(result.timeline).toHaveLength(6);
  });
});
