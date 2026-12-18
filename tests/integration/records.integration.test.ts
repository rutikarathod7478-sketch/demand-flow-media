import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';
import { createApp } from '../../apps/api/src/app.js';
import { closePool, query } from '../../apps/api/src/database/pool.js';

describe('Records API + PostgreSQL Integration', () => {
  const createdIds: string[] = [];

  afterAll(async () => {
    for (const id of createdIds) {
      await query('DELETE FROM system_record_events WHERE record_id = $1', [id]).catch(
        () => undefined,
      );
      await query('DELETE FROM system_records WHERE id = $1', [id]).catch(
        () => undefined,
      );
    }
    await closePool();
  });

  it('persists, fetches, and transactionally archives a record in PostgreSQL', async () => {
    const app = createApp();
    const slug = `integration-${Date.now()}`;

    const createRes = await request(app)
      .post('/api/v1/records')
      .send({
        slug,
        title: 'Integration Test Record',
        payload: { source: 'vitest' },
      });

    expect(createRes.status).toBe(201);
    expect(createRes.body.success).toBe(true);
    const id = createRes.body.data.id as string;
    createdIds.push(id);

    const dupRes = await request(app)
      .post('/api/v1/records')
      .send({ slug, title: 'Duplicate Slug' });
    expect(dupRes.status).toBe(409);

    const getRes = await request(app).get(`/api/v1/records/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.data.slug).toBe(slug);

    const archiveRes = await request(app).patch(`/api/v1/records/${id}/archive`);
    expect(archiveRes.status).toBe(200);
    expect(archiveRes.body.data.status).toBe('archived');
  });
});
