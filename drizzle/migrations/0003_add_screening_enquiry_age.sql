ALTER TABLE public.lead_enquiries ADD COLUMN IF NOT EXISTS age integer;
ALTER TABLE public.lead_enquiries ADD CONSTRAINT lead_enquiries_age_check CHECK (age IS NULL OR age BETWEEN 1 AND 120);
GRANT ALL ON public.lead_enquiries TO service_role;
ALTER TABLE public.lead_enquiries ENABLE ROW LEVEL SECURITY;