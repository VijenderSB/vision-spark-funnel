ALTER TABLE public.forum_posts ADD COLUMN IF NOT EXISTS editorial_approved boolean NOT NULL DEFAULT false;
COMMENT ON COLUMN public.forum_posts.editorial_approved IS 'Explicit medical communication review; email verification alone never authorises public display. Existing posts require review, including synthetic seed content.';
DROP POLICY IF EXISTS "Verified published posts public read" ON public.forum_posts;
CREATE POLICY "Editorially approved posts public read" ON public.forum_posts FOR SELECT TO anon, authenticated USING (status = 'published' AND verified_at IS NOT NULL AND editorial_approved = true);
REVOKE SELECT ON public.forum_posts FROM anon, authenticated;
GRANT SELECT (id, thread_id, parent_id, author_name, author_city, body, status, created_at, updated_at, verified_at, editorial_approved) ON public.forum_posts TO anon, authenticated;
GRANT ALL ON public.forum_posts TO service_role;