CREATE TABLE public.enquiry_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) <= 100),
  phone text NOT NULL CHECK (char_length(phone) <= 20),
  email text NOT NULL CHECK (char_length(email) <= 255),
  product text NOT NULL CHECK (char_length(product) <= 120),
  size text NOT NULL CHECK (char_length(size) <= 20),
  message text NOT NULL CHECK (char_length(message) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.enquiry_submissions TO service_role;
ALTER TABLE public.enquiry_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server manages enquiries" ON public.enquiry_submissions FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE TABLE public.newsletter_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (char_length(email) <= 255),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.newsletter_signups TO service_role;
ALTER TABLE public.newsletter_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server manages newsletter" ON public.newsletter_signups FOR ALL TO service_role USING (true) WITH CHECK (true);