-- Fix function search path security warnings

-- Update the check_business_limit function with security definer and search path
CREATE OR REPLACE FUNCTION public.check_business_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  IF (SELECT COUNT(*) FROM public.businesses WHERE user_id = NEW.user_id) >= 2 THEN
    RAISE EXCEPTION 'Users can have a maximum of 2 businesses';
  END IF;
  RETURN NEW;
END;
$$;

-- Update the update_updated_at_column function with security definer and search path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;