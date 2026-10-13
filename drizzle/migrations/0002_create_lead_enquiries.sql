CREATE TABLE public.lead_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
  mobile TEXT NOT NULL CHECK (mobile ~ '^[6-9][0-9]{9}$'),
  city TEXT NOT NULL CHECK (char_length(city) BETWEEN 2 AND 80),
  topic TEXT NOT NULL CHECK (topic IN ('Appointment callback', 'Price estimate', 'Insurance & cashless', 'General question')),
  message TEXT CHECK (message IS NULL OR char_length(message) <= 500),
  source_path TEXT NOT NULL CHECK (char_length(source_path) BETWEEN 1 AND 200),
  request_fingerprint TEXT NOT NULL CHECK (char_length(request_fingerprint) = 64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.lead_enquiries TO service_role;
ALTER TABLE public.lead_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX lead_enquiries_fingerprint_created_idx ON public.lead_enquiries (request_fingerprint, created_at DESC);
CREATE INDEX lead_enquiries_mobile_created_idx ON public.lead_enquiries (mobile, created_at DESC);