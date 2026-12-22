-- Rollback for 0008_careers_positions
ALTER TABLE career_applications DROP COLUMN IF EXISTS position_id;
DROP TABLE IF EXISTS career_positions;
