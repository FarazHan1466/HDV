-- HDV Vault Relational / Audit Export Schema (v4)
CREATE TABLE IF NOT EXISTS vault_assets (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  pillar TEXT NOT NULL,
  sub_folder TEXT NOT NULL DEFAULT 'general',
  category_label TEXT,
  version TEXT NOT NULL DEFAULT 'Final',
  size_bytes BIGINT NOT NULL DEFAULT 0,
  sha256 TEXT,
  thumbnail_url TEXT,
  media_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  deleted_at BIGINT,
  created_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS share_links (
  id TEXT PRIMARY KEY,
  asset_id TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  expires_at BIGINT NOT NULL,
  revoked_at BIGINT
);
