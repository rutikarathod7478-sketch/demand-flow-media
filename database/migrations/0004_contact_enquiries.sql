-- Migration: 0004_contact_enquiries
-- Purpose: Store B2B client enquiries submitted via /contact-us and /api/v1/contact/enquiries.
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code VARCHAR(32) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  business_email VARCHAR(180) NOT NULL,
  company_name VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  job_title VARCHAR(120) NOT NULL,
  industry VARCHAR(120) NOT NULL,
  service_interested_in VARCHAR(64) NOT NULL,
  estimated_requirement VARCHAR(500) NULL,
  message TEXT NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_contact_enquiries_ref UNIQUE (reference_code),
  CONSTRAINT chk_contact_enquiries_service CHECK (
    service_interested_in IN (
      'Account-Based Marketing',
      'Email Marketing',
      'Content Syndication',
      'B2B Lead Generation',
      'Demand Generation',
      'Other'
    )
  ),
  CONSTRAINT chk_contact_enquiries_status CHECK (status IN ('new', 'qualified', 'archived'))
);

CREATE INDEX IF NOT EXISTS idx_contact_enquiries_service_created_at
  ON contact_enquiries (service_interested_in, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_enquiries_company
  ON contact_enquiries (company_name, created_at DESC);
