-- Rang Rajasthani Database Schema
-- Compatible with both Supabase (Postgres) and Neon (Serverless Postgres).
-- Applied via Supabase MCP migration `create_submissions_table`.

CREATE TABLE IF NOT EXISTS public.submissions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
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
  ON public.submissions (form_type, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_submissions_status
  ON public.submissions (status);

-- Row Level Security enabled with no anon/authenticated policies:
-- public client keys cannot read/list private applicant submissions.
-- Render backend connects via DATABASE_URL (or SUPABASE_SERVICE_ROLE_KEY) to insert securely.
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
