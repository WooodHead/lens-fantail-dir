CREATE TABLE IF NOT EXISTS lf_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  storage_gb INTEGER NOT NULL,
  galleries INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_lf_presets_owner_time ON lf_presets(owner_user_id, created_at DESC);
