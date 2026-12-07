DROP POLICY IF EXISTS "Threads public read" ON public.forum_threads;
CREATE POLICY "Public read recognised forum threads" ON public.forum_threads
  FOR SELECT TO anon, authenticated
  USING (scope_type IN ('general', 'iol_brand', 'iol_manufacturer', 'centre', 'location') AND length(scope_slug) > 0);