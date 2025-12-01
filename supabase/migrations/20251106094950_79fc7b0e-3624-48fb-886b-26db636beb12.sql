-- Add location column to cars table
ALTER TABLE public.cars 
ADD COLUMN location text NOT NULL DEFAULT 'New York';

-- Update existing cars with different locations
UPDATE public.cars 
SET location = CASE 
  WHEN category = 'Luxury Sedan' THEN 'New York'
  WHEN category = 'Sports Car' THEN 'Los Angeles'
  WHEN category = 'Luxury SUV' THEN 'Miami'
  ELSE 'New York'
END;