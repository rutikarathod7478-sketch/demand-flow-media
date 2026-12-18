-- Development seed: idempotent foundation metadata entry
INSERT INTO app_metadata (key, value, description)
VALUES (
  'foundation.status',
  '{"initialized": true, "architecture": "modular-monorepo"}'::jsonb,
  'Verifies initial SQL migration and seeded read/write access'
)
ON CONFLICT (key) DO UPDATE
SET
  value = EXCLUDED.value,
  description = EXCLUDED.description,
  updated_at = NOW();
