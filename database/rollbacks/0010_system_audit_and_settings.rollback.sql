-- Rollback for 0010_system_audit_and_settings
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS activity_logs;
DROP TABLE IF EXISTS app_settings;
