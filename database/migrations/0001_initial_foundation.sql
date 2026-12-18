-- Migration: 0001_initial_foundation
-- Purpose: Establish initial foundational metadata table with constraints and indexes.
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS app_metadata (
  key VARCHAR(128) PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT app_metadata_key_nonempty CHECK (length(trim(key)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_app_metadata_updated_at
  ON app_metadata (updated_at DESC);
