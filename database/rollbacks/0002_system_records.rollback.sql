-- Manual Rollback Reference for 0002_system_records
-- WARNING: Never run destructive DROP statements while an older or newer application
-- color (Blue/Green) still references these tables. Execute ONLY during a controlled
-- maintenance/contract step after all traffic and active containers stop referencing them.

BEGIN;

DROP INDEX IF EXISTS idx_system_record_events_record_id_created_at;
DROP TABLE IF EXISTS system_record_events;

DROP INDEX IF EXISTS idx_system_records_status_created_at;
DROP TABLE IF EXISTS system_records;

DELETE FROM schema_migrations WHERE version = '0002';

COMMIT;
