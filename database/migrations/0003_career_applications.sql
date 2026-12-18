-- Migration: 0003_career_applications
-- Purpose: Store candidate job applications submitted via /careers and /api/v1/careers/applications.
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS career_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code VARCHAR(32) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  position VARCHAR(160) NOT NULL,
  department VARCHAR(100) NOT NULL,
  total_experience VARCHAR(60) NOT NULL,
  current_location VARCHAR(120) NOT NULL,
  linkedin_url VARCHAR(255) NULL,
  message TEXT NOT NULL,
  privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
  resume_file_name VARCHAR(255) NOT NULL,
  resume_mime_type VARCHAR(128) NOT NULL,
  resume_size_bytes INTEGER NOT NULL,
  resume_data BYTEA NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'submitted',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_career_applications_ref UNIQUE (reference_code),
  CONSTRAINT chk_career_applications_consent CHECK (privacy_consent = TRUE),
  CONSTRAINT chk_career_applications_resume_size CHECK (resume_size_bytes > 0 AND resume_size_bytes <= 2097152),
  CONSTRAINT chk_career_applications_status CHECK (status IN ('submitted', 'reviewing', 'archived'))
);

CREATE INDEX IF NOT EXISTS idx_career_applications_department_created_at
  ON career_applications (department, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_career_applications_email
  ON career_applications (email, created_at DESC);
