-- Migration: 0008_careers_positions
-- Purpose: Manage open career positions from /admin and link career_applications cleanly.
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS career_positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(180) NOT NULL,
  department VARCHAR(100) NOT NULL,
  employment_type VARCHAR(64) NOT NULL DEFAULT 'Full-time',
  location VARCHAR(160) NOT NULL,
  experience VARCHAR(80) NOT NULL DEFAULT '',
  short_description TEXT NOT NULL DEFAULT '',
  responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  qualifications JSONB NOT NULL DEFAULT '[]'::jsonb,
  status VARCHAR(24) NOT NULL DEFAULT 'open',
  is_sample_vacancy BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_career_positions_title_nonempty CHECK (length(trim(title)) >= 1),
  CONSTRAINT chk_career_positions_status CHECK (status IN ('open', 'paused', 'closed'))
);

CREATE INDEX IF NOT EXISTS idx_career_positions_status_dept
  ON career_positions (status, department, created_at DESC);

ALTER TABLE career_applications
  ADD COLUMN IF NOT EXISTS position_id UUID NULL REFERENCES career_positions(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_career_applications_position_id
  ON career_applications (position_id);

DROP TRIGGER IF EXISTS trg_career_positions_updated_at ON career_positions;
CREATE TRIGGER trg_career_positions_updated_at
  BEFORE UPDATE ON career_positions
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();
