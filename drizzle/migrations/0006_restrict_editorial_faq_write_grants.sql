REVOKE ALL ON public.forum_editorial_faqs FROM anon, authenticated;
GRANT SELECT ON public.forum_editorial_faqs TO anon, authenticated;
GRANT ALL ON public.forum_editorial_faqs TO service_role;