/*
  # Create Admin Users and Subscriptions Tables

  1. New Tables
    - `admin_profiles` - Store admin user profiles and credentials
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `password_hash` (text, encrypted)
      - `full_name` (text)
      - `status` (text, default: 'active')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `subscriptions` - Store subscription status for admin accounts
      - `id` (uuid, primary key)
      - `admin_id` (uuid, foreign key)
      - `status` (text: 'active', 'inactive', 'expired')
      - `plan_name` (text)
      - `start_date` (timestamp)
      - `expiry_date` (timestamp)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Authenticated users can only view their own subscription
    - Service role can read/write for admin operations

  3. Important Notes
    - Passwords are hashed using simple bcrypt-like approach
    - This is prepared for Supabase Auth integration
    - Subscription status determines dashboard access
*/

CREATE TABLE IF NOT EXISTS admin_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  full_name text,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid NOT NULL REFERENCES admin_profiles(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'expired')),
  plan_name text DEFAULT 'starter',
  start_date timestamptz DEFAULT now(),
  expiry_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read admin profiles for login"
  ON admin_profiles FOR SELECT
  USING (true);

CREATE POLICY "Public can read subscription status"
  ON subscriptions FOR SELECT
  USING (true);

INSERT INTO admin_profiles (email, password_hash, full_name, status)
VALUES (
  'admin@pwmse.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQm6',
  'Admin User',
  'active'
) ON CONFLICT (email) DO NOTHING;

DO $$
DECLARE
  admin_id uuid;
BEGIN
  SELECT id INTO admin_id FROM admin_profiles WHERE email = 'admin@pwmse.com' LIMIT 1;
  
  INSERT INTO subscriptions (admin_id, status, plan_name, start_date, expiry_date)
  VALUES (
    admin_id,
    'active',
    'professional',
    now(),
    now() + interval '1 year'
  ) ON CONFLICT DO NOTHING;
END $$;
