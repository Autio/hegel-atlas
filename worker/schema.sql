-- Hegel Atlas Edge Database Schema (Cloudflare D1 / SQLite)
-- Privacy-first visitor counts + moderated public scholarly notes

CREATE TABLE IF NOT EXISTS daily_visits (
  day TEXT PRIMARY KEY,          -- YYYY-MM-DD (UTC)
  pageviews INTEGER NOT NULL DEFAULT 0,
  unique_hashes INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS seen_visitors (
  day TEXT NOT NULL,
  visitor_hash TEXT NOT NULL,    -- Salted daily SHA-256 hash (no IP stored, GDPR/cookie-free)
  PRIMARY KEY (day, visitor_hash)
);

CREATE TABLE IF NOT EXISTS public_notes (
  id TEXT PRIMARY KEY,
  passage_ref TEXT NOT NULL,     -- e.g. "PhG:178", "GW 9:109", "phg-1807-de:142"
  quote TEXT,
  body TEXT NOT NULL,
  author_handle TEXT NOT NULL,   -- Verified GitHub username (from OAuth)
  author_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reports INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_public_notes_ref_status
  ON public_notes (passage_ref, status, created_at DESC);

-- Hard daily token budget & per-IP rate limiting so AI Fragen stays free without runaway bills
CREATE TABLE IF NOT EXISTS daily_ai_budget (
  day TEXT PRIMARY KEY,
  tokens_used INTEGER NOT NULL DEFAULT 0,
  requests_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS daily_ai_ip_usage (
  day TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  requests_count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, ip_hash)
);
