-- Rang Rajasthani Database Schema
-- Compatible with both Supabase (Postgres) and Neon (Serverless Postgres).
-- Run this once in the Supabase SQL Editor or Neon SQL Editor.

CREATE TABLE IF NOT EXISTS submissions (
  id BIGSERIAL PRIMARY KEY,
  reference_id TEXT NOT NULL UNIQUE,
  form_type TEXT NOT NULL CHECK (
    form_type IN ('student_training', 'vendor_msme', 'volunteer', 'partner_csr', 'contact')
  ),
  full_name TEXT NOT NULL,
  phone_or_contact TEXT,
  location TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_submissions_form_type_created
  ON submissions (form_type, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_submissions_status
  ON submissions (status);

-- If using Supabase: enable Row Level Security so public anon key cannot read/list private applicant data.
-- Backend uses DATABASE_URL or SUPABASE_SERVICE_ROLE_KEY on Render to insert securely.
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
