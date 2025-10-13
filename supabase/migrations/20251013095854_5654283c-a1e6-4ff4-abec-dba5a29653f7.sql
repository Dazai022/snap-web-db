-- Fix function search path
DROP FUNCTION IF EXISTS public.handle_updated_at() CASCADE;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Recreate trigger
CREATE TRIGGER set_notes_updated_at
  BEFORE UPDATE ON public.notes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Enable RLS on notes table
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

-- Create public access policies (anyone can read, create, update, delete)
CREATE POLICY "Enable read access for all users" ON public.notes
  FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON public.notes
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update access for all users" ON public.notes
  FOR UPDATE USING (true);

CREATE POLICY "Enable delete access for all users" ON public.notes
  FOR DELETE USING (true);