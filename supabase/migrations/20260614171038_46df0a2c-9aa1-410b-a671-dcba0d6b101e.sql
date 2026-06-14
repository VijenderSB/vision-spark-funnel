CREATE TABLE public.iol_price_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL CHECK (char_length(patient_name) BETWEEN 2 AND 80),
  mobile TEXT NOT NULL CHECK (mobile ~ '^[6-9][0-9]{9}$'),
  city TEXT NOT NULL CHECK (char_length(city) BETWEEN 2 AND 80),
  age SMALLINT NOT NULL CHECK (age BETWEEN 1 AND 120),
  payment_category TEXT NOT NULL CHECK (payment_category IN ('Cash', 'Insurance', 'CGHS', 'ECHS', 'DGEHS', 'PSU', 'Corporate')),
  iol_context TEXT NOT NULL CHECK (char_length(iol_context) BETWEEN 2 AND 120),
  source_path TEXT NOT NULL CHECK (char_length(source_path) BETWEEN 1 AND 200),
  request_fingerprint TEXT NOT NULL CHECK (char_length(request_fingerprint) = 64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.iol_price_enquiries TO service_role;
ALTER TABLE public.iol_price_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX iol_price_enquiries_fingerprint_created_idx ON public.iol_price_enquiries (request_fingerprint, created_at DESC);
CREATE INDEX iol_price_enquiries_mobile_created_idx ON public.iol_price_enquiries (mobile, created_at DESC);
CREATE OR REPLACE FUNCTION public.update_iol_price_enquiries_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
CREATE TRIGGER update_iol_price_enquiries_updated_at
BEFORE UPDATE ON public.iol_price_enquiries
FOR EACH ROW
EXECUTE FUNCTION public.update_iol_price_enquiries_updated_at();