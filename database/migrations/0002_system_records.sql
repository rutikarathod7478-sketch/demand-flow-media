-- Migration: 0002_system_records
-- Purpose: Reference domain-neutral tables for end-to-end API, parameterized SQL, and transaction verification.
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS system_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(64) NOT NULL,
  title VARCHAR(160) NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  status VARCHAR(24) NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_system_records_slug UNIQUE (slug),
  CONSTRAINT chk_system_records_status CHECK (status IN ('active', 'archived')),
  CONSTRAINT chk_system_records_slug_nonempty CHECK (length(trim(slug)) >= 2),
  CONSTRAINT chk_system_records_title_nonempty CHECK (length(trim(title)) >= 1)
);

CREATE INDEX IF NOT EXISTS idx_system_records_status_created_at
  ON system_records (status, created_at DESC);

CREATE TABLE IF NOT EXISTS system_record_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  record_id UUID NOT NULL REFERENCES system_records(id) ON DELETE RESTRICT,
  event_type VARCHAR(64) NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_system_record_events_type_nonempty CHECK (length(trim(event_type)) >= 1)
);

CREATE INDEX IF NOT EXISTS idx_system_record_events_record_id_created_at
  ON system_record_events (record_id, created_at DESC);
