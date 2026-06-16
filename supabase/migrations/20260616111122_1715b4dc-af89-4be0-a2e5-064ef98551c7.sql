-- Forum email verification flow

ALTER TABLE public.forum_posts
  ADD COLUMN IF NOT EXISTS author_email text,
  ADD COLUMN IF NOT EXISTS verification_token text,
  ADD COLUMN IF NOT EXISTS otp_code text,
  ADD COLUMN IF NOT EXISTS otp_expires_at timestamptz,
  ADD COLUMN IF NOT EXISTS verified_at timestamptz;

CREATE UNIQUE INDEX IF NOT EXISTS forum_posts_verification_token_idx
  ON public.forum_posts (verification_token)
  WHERE verification_token IS NOT NULL;

-- Drop and recreate the public-read policy to only show verified posts
DROP POLICY IF EXISTS "Published posts public read" ON public.forum_posts;
CREATE POLICY "Verified published posts public read"
  ON public.forum_posts FOR SELECT
  TO anon, authenticated
  USING (status = 'published' AND verified_at IS NOT NULL);

-- Trusted browser/email pairs so verified users skip re-verification for 30 days
CREATE TABLE IF NOT EXISTS public.verified_identities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  browser_token text NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (email, browser_token)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.verified_identities TO service_role;

ALTER TABLE public.verified_identities ENABLE ROW LEVEL SECURITY;

-- No public policies: only service_role (server functions) touches this table.
