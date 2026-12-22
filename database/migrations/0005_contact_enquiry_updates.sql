-- Migration: 0005_contact_enquiry_updates
-- Purpose: Align contact_enquiries with the 2027 contact-us form —
--          12 service options + "Not sure yet", optional phone/industry,
--          job title collected as a real field.
-- Compatibility: Backward-compatible (relaxes constraints only).

ALTER TABLE contact_enquiries
  ALTER COLUMN phone DROP NOT NULL,
  ALTER COLUMN industry DROP NOT NULL;

ALTER TABLE contact_enquiries
  DROP CONSTRAINT IF EXISTS chk_contact_enquiries_service;

ALTER TABLE contact_enquiries
  ADD CONSTRAINT chk_contact_enquiries_service CHECK (
    service_interested_in IN (
      'IQA Identification & Intent Mapping',
      'PQL Capture for Product-Led Motions',
      'Signal-Based Outbound & Executive Appointment Setting',
      'SAL Handoff & Pipeline Delivery',
      'Buying Group Marketing + Programmatic ABM',
      'Full-Funnel Signal Programs',
      'Buying Group Experience',
      'Signal-Triggered Nurture',
      'Verified Prospect Data & Buying Group Enrichment',
      'Signal-Triggered Email Outreach',
      'Webinar & Event Attendance',
      'Contact Data Health',
      'Not sure yet'
    )
  );
