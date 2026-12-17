-- ============================================
-- ADD SOCIAL MEDIA AND MAPS TO BARBERSHOPS
-- ============================================

-- Add social media columns
ALTER TABLE public.barbershops 
ADD COLUMN IF NOT EXISTS instagram_url TEXT,
ADD COLUMN IF NOT EXISTS facebook_url TEXT;

-- Add Google Maps columns
ALTER TABLE public.barbershops 
ADD COLUMN IF NOT EXISTS google_maps_url_1 TEXT,
ADD COLUMN IF NOT EXISTS google_maps_url_2 TEXT,
ADD COLUMN IF NOT EXISTS primary_map_url TEXT;
