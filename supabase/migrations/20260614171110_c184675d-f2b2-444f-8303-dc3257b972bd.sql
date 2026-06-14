CREATE POLICY "Trusted services manage IOL price enquiries"
ON public.iol_price_enquiries
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);