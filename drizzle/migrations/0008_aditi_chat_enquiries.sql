-- Aditi chatbot: let the existing lead_enquiries table hold partial chat enquiries.
-- A chat enquiry is created as soon as a valid phone number + contact consent is received,
-- then updated (same row, via a hashed per-enquiry token) as further details arrive.
-- Existing website-form rows and behaviour are unchanged.

ALTER TABLE public.lead_enquiries
  ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT 'website_form',
  ADD COLUMN IF NOT EXISTS age_group text,
  ADD COLUMN IF NOT EXISTS mediclaim_status text,
  ADD COLUMN IF NOT EXISTS insurer_panel text,
  ADD COLUMN IF NOT EXISTS cataract_status text,
  ADD COLUMN IF NOT EXISTS contact_consent boolean,
  ADD COLUMN IF NOT EXISTS contact_consent_at timestamptz,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz,
  ADD COLUMN IF NOT EXISTS update_token_hash text;

-- Chat enquiries may not have a name or city yet.
ALTER TABLE public.lead_enquiries ALTER COLUMN name DROP NOT NULL;
ALTER TABLE public.lead_enquiries ALTER COLUMN city DROP NOT NULL;

-- Indian mobiles stay 10 digits; international numbers are stored as E.164 (+CC...).
ALTER TABLE public.lead_enquiries DROP CONSTRAINT IF EXISTS lead_enquiries_mobile_check;
ALTER TABLE public.lead_enquiries ADD CONSTRAINT lead_enquiries_mobile_check
  CHECK (mobile ~ '^[6-9][0-9]{9}$' OR mobile ~ '^\+[1-9][0-9]{7,14}$');

ALTER TABLE public.lead_enquiries DROP CONSTRAINT IF EXISTS lead_enquiries_topic_check;
ALTER TABLE public.lead_enquiries ADD CONSTRAINT lead_enquiries_topic_check
  CHECK (topic IN (
    'Appointment callback', 'Price estimate', 'Insurance & cashless', 'General question',
    'Surgery cost', 'Mediclaim coverage', 'Lens options', 'Blurred vision', 'Cataract problem', 'Counsellor callback'
  ));

ALTER TABLE public.lead_enquiries
  ADD CONSTRAINT lead_enquiries_source_check CHECK (source IN ('website_form', 'aditi_chat')),
  ADD CONSTRAINT lead_enquiries_form_required_check CHECK (source <> 'website_form' OR (name IS NOT NULL AND city IS NOT NULL)),
  ADD CONSTRAINT lead_enquiries_chat_consent_check CHECK (source <> 'aditi_chat' OR (contact_consent IS TRUE AND contact_consent_at IS NOT NULL)),
  ADD CONSTRAINT lead_enquiries_age_group_check CHECK (age_group IS NULL OR age_group IN ('Below 40', '40-49', '50-59', '60-69', '70-79', '80+')),
  ADD CONSTRAINT lead_enquiries_mediclaim_check CHECK (mediclaim_status IS NULL OR mediclaim_status IN ('yes', 'no', 'not_sure')),
  ADD CONSTRAINT lead_enquiries_insurer_check CHECK (insurer_panel IS NULL OR char_length(insurer_panel) BETWEEN 2 AND 80),
  ADD CONSTRAINT lead_enquiries_cataract_check CHECK (cataract_status IS NULL OR cataract_status IN ('yes', 'no', 'not_sure')),
  ADD CONSTRAINT lead_enquiries_token_check CHECK (update_token_hash IS NULL OR char_length(update_token_hash) = 64);

CREATE INDEX IF NOT EXISTS lead_enquiries_source_created_idx ON public.lead_enquiries (source, created_at DESC);

COMMENT ON COLUMN public.lead_enquiries.source IS 'website_form = existing enquiry forms; aditi_chat = Aditi chatbot (may be partial: phone + consent first, details added later).';
COMMENT ON COLUMN public.lead_enquiries.update_token_hash IS 'SHA-256 of the per-enquiry token held only by the visitor''s chat session; lets the chat update its own enquiry without duplicates.';

-- Access is unchanged: RLS on, service_role (server) writes, admins may SELECT.
GRANT ALL ON public.lead_enquiries TO service_role;
