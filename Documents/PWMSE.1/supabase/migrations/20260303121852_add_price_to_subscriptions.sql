/*
  # Add price field to subscriptions table

  1. Changes
    - Add `price_php` column to track subscription cost in Philippine Peso
    - Add `plan_type` column to distinguish between monthly, annual, and promo plans

  2. Important Notes
    - Price in PHP currency for the payment plan
    - Plan type helps identify subscription tier
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'subscriptions' AND column_name = 'price_php'
  ) THEN
    ALTER TABLE subscriptions ADD COLUMN price_php decimal(10, 2);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'subscriptions' AND column_name = 'plan_type'
  ) THEN
    ALTER TABLE subscriptions ADD COLUMN plan_type text DEFAULT 'monthly';
  END IF;
END $$;
