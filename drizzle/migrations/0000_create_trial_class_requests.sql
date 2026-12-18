CREATE TABLE public.trial_class_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  modality text NOT NULL,
  preferred_period text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX trial_class_requests_created_at_idx ON public.trial_class_requests (created_at DESC);
GRANT ALL ON public.trial_class_requests TO service_role;
ALTER TABLE public.trial_class_requests ENABLE ROW LEVEL SECURITY;