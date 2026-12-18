import type { CreateRecordInput, ListRecordsQuery } from '@demandflow/shared';
import { query, withTransaction } from '../../database/pool.js';
import type { SystemRecordRow } from './records.types.js';

export async function findRecords(filters: ListRecordsQuery): Promise<{
  rows: SystemRecordRow[];
  total: number;
}> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (filters.status) {
    params.push(filters.status);
    conditions.push(`status = $${params.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countResult = await query<{ total_count: string }>(
    `SELECT COUNT(*)::text AS total_count FROM system_records ${whereClause}`,
    params,
  );

  const listParams = [...params, filters.limit, filters.offset];
  const limitParam = `$${params.length + 1}`;
  const offsetParam = `$${params.length + 2}`;

  const dataResult = await query<SystemRecordRow>(
    `SELECT id, slug, title, payload, status, created_at, updated_at
     FROM system_records
     ${whereClause}
     ORDER BY created_at DESC
     LIMIT ${limitParam}
     OFFSET ${offsetParam}`,
    listParams,
  );

  return {
    rows: dataResult.rows,
    total: Number(countResult.rows[0]?.total_count ?? 0),
  };
}

export async function findRecordById(id: string): Promise<SystemRecordRow | null> {
  const result = await query<SystemRecordRow>(
    `SELECT id, slug, title, payload, status, created_at, updated_at
     FROM system_records
     WHERE id = $1`,
    [id],
  );

  return result.rows[0] ?? null;
}

export async function findRecordBySlug(slug: string): Promise<SystemRecordRow | null> {
  const result = await query<SystemRecordRow>(
    `SELECT id, slug, title, payload, status, created_at, updated_at
     FROM system_records
     WHERE slug = $1`,
    [slug],
  );

  return result.rows[0] ?? null;
}

export async function createRecordWithAuditEvent(
  input: CreateRecordInput,
): Promise<SystemRecordRow> {
  return withTransaction(async (client) => {
    const insertResult = await client.query<SystemRecordRow>(
      `INSERT INTO system_records (slug, title, payload)
       VALUES ($1, $2, $3::jsonb)
       RETURNING id, slug, title, payload, status, created_at, updated_at`,
      [input.slug, input.title, JSON.stringify(input.payload)],
    );

    const created = insertResult.rows[0];
    if (!created) {
      throw new Error('Insert into system_records did not return created row.');
    }

    await client.query(
      `INSERT INTO system_record_events (record_id, event_type, metadata)
       VALUES ($1, $2, $3::jsonb)`,
      [created.id, 'RECORD_CREATED', JSON.stringify({ slug: created.slug })],
    );

    return created;
  });
}

export async function archiveRecordWithAuditEvent(
  id: string,
): Promise<SystemRecordRow | null> {
  return withTransaction(async (client) => {
    const updateResult = await client.query<SystemRecordRow>(
      `UPDATE system_records
       SET status = 'archived', updated_at = NOW()
       WHERE id = $1 AND status = 'active'
       RETURNING id, slug, title, payload, status, created_at, updated_at`,
      [id],
    );

    const updated = updateResult.rows[0];
    if (!updated) {
      return null;
    }

    await client.query(
      `INSERT INTO system_record_events (record_id, event_type, metadata)
       VALUES ($1, $2, $3::jsonb)`,
      [updated.id, 'RECORD_ARCHIVED', JSON.stringify({ slug: updated.slug })],
    );

    return updated;
  });
}
