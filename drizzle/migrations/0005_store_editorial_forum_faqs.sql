CREATE TABLE public.forum_editorial_faqs (
  id text PRIMARY KEY,
  category text NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  sources jsonb NOT NULL DEFAULT '[]'::jsonb,
  note text,
  content_origin text NOT NULL DEFAULT 'editorial' CHECK (content_origin = 'editorial'),
  reviewed_at date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.forum_editorial_faqs TO anon, authenticated;
GRANT ALL ON public.forum_editorial_faqs TO service_role;
ALTER TABLE public.forum_editorial_faqs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read editorial FAQs" ON public.forum_editorial_faqs FOR SELECT TO anon, authenticated USING (content_origin = 'editorial');
CREATE TRIGGER forum_editorial_faqs_updated_at BEFORE UPDATE ON public.forum_editorial_faqs FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
COMMENT ON TABLE public.forum_editorial_faqs IS 'Source-linked editorial questions and educational answers. Separate from visitor questions, comments, identities, verification and moderation in forum_posts.';