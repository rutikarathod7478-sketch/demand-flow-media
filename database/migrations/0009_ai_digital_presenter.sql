-- Migration: 0009_ai_digital_presenter
-- Purpose: Persistence tables for the Manual & AI Digital Presenter module.
--          Stores metadata/URLs only for voiceover & animation assets (no binary blobs).
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS presenter_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(160) NOT NULL,
  voice_id VARCHAR(120) NULL,
  avatar_url VARCHAR(1000) NULL,
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_presenter_profiles_name_nonempty CHECK (length(trim(name)) >= 1)
);

CREATE TABLE IF NOT EXISTS presenter_scripts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES presenter_profiles(id) ON DELETE CASCADE,
  section_key VARCHAR(120) NOT NULL,
  title VARCHAR(200) NOT NULL,
  script_text TEXT NOT NULL,
  voiceover_url VARCHAR(1000) NULL,
  animation_ref VARCHAR(255) NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_presenter_scripts_profile_section UNIQUE (profile_id, section_key)
);

CREATE INDEX IF NOT EXISTS idx_presenter_scripts_profile_sort
  ON presenter_scripts (profile_id, sort_order ASC);

CREATE TABLE IF NOT EXISTS presenter_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NULL REFERENCES presenter_profiles(id) ON DELETE SET NULL,
  visitor_id VARCHAR(120) NULL,
  channel VARCHAR(32) NOT NULL DEFAULT 'web',
  status VARCHAR(24) NOT NULL DEFAULT 'active',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_presenter_sessions_status CHECK (status IN ('active', 'completed', 'abandoned'))
);

CREATE INDEX IF NOT EXISTS idx_presenter_sessions_visitor_started
  ON presenter_sessions (visitor_id, started_at DESC);

CREATE TABLE IF NOT EXISTS presenter_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES presenter_sessions(id) ON DELETE CASCADE,
  role VARCHAR(24) NOT NULL,
  content TEXT NOT NULL,
  tokens_used INTEGER NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_presenter_messages_role CHECK (role IN ('user', 'assistant', 'system')),
  CONSTRAINT chk_presenter_messages_tokens CHECK (tokens_used IS NULL OR tokens_used >= 0)
);

CREATE INDEX IF NOT EXISTS idx_presenter_messages_session_created
  ON presenter_messages (session_id, created_at ASC);

DROP TRIGGER IF EXISTS trg_presenter_profiles_updated_at ON presenter_profiles;
CREATE TRIGGER trg_presenter_profiles_updated_at
  BEFORE UPDATE ON presenter_profiles
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();

DROP TRIGGER IF EXISTS trg_presenter_scripts_updated_at ON presenter_scripts;
CREATE TRIGGER trg_presenter_scripts_updated_at
  BEFORE UPDATE ON presenter_scripts
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();
