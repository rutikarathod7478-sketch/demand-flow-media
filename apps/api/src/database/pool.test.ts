import { afterEach, describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = 'postgresql://demandflow_app:test@localhost:5432/demandflow';
});

const mockPoolQuery = vi.fn();
const mockClientQuery = vi.fn();
const mockClientRelease = vi.fn();
const mockPoolEnd = vi.fn(async () => undefined);

vi.mock('pg', () => {
  class MockPool {
    totalCount = 2;
    idleCount = 1;
    waitingCount = 0;

    on() {
      return this;
    }

    query(...args: unknown[]) {
      return mockPoolQuery(...args);
    }

    async connect() {
      return {
        query: (...args: unknown[]) => mockClientQuery(...args),
        release: (...args: unknown[]) => mockClientRelease(...args),
      };
    }

    async end() {
      return mockPoolEnd();
    }
  }
  return { Pool: MockPool };
});

import { closePool, getPoolMetrics, query, withTransaction } from './pool.js';

describe('PostgreSQL Connection Pool & Transactions', () => {
  afterEach(async () => {
    mockPoolQuery.mockReset();
    mockClientQuery.mockReset();
    mockClientRelease.mockReset();
    await closePool();
  });

  it('tracks query counts and latency in getPoolMetrics()', async () => {
    mockPoolQuery.mockResolvedValueOnce({ rows: [{ ok: 1 }] });

    const before = getPoolMetrics();
    await query('SELECT 1 AS ok');
    const afterSuccess = getPoolMetrics();

    expect(afterSuccess.totalQueries).toBe(before.totalQueries + 1);
    expect(afterSuccess.failedQueries).toBe(before.failedQueries);
    expect(typeof afterSuccess.lastQueryLatencyMs).toBe('number');

    mockPoolQuery.mockRejectedValueOnce(new Error('Simulated query error'));
    await expect(query('SELECT broken')).rejects.toThrow('Simulated query error');
    const afterError = getPoolMetrics();
    expect(afterError.failedQueries).toBe(before.failedQueries + 1);
  });

  it('commits transaction on success and releases client', async () => {
    mockClientQuery.mockResolvedValue({ rows: [] });

    const result = await withTransaction(async (client) => {
      await client.query('INSERT INTO system_records (slug, title) VALUES ($1, $2)', [
        'tx-ok',
        'TX OK',
      ]);
      return 'done';
    });

    expect(result).toBe('done');
    expect(mockClientQuery.mock.calls.map((c) => c[0])).toEqual([
      'BEGIN',
      'INSERT INTO system_records (slug, title) VALUES ($1, $2)',
      'COMMIT',
    ]);
    expect(mockClientRelease).toHaveBeenCalledTimes(1);
  });

  it('rolls back transaction on failure and always releases client', async () => {
    mockClientQuery.mockImplementation(async (sql: string) => {
      if (sql.startsWith('INSERT')) {
        throw new Error('Constraint failure');
      }
      return { rows: [] };
    });

    await expect(
      withTransaction(async (client) => {
        await client.query('INSERT INTO system_records (slug, title) VALUES ($1, $2)', [
          'tx-fail',
          'TX Fail',
        ]);
      }),
    ).rejects.toThrow('Constraint failure');

    expect(mockClientQuery.mock.calls.map((c) => c[0])).toEqual([
      'BEGIN',
      'INSERT INTO system_records (slug, title) VALUES ($1, $2)',
      'ROLLBACK',
    ]);
    expect(mockClientRelease).toHaveBeenCalledTimes(1);
  });
});
