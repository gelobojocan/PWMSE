/*
  # Create Customers Table

  1. New Tables
    - `customers`
      - `id` (uuid, primary key)
      - `admin_id` (uuid, foreign key to admin_profiles)
      - `name` (text) - Customer company/name
      - `email` (text) - Customer contact email
      - `phone` (text) - Customer phone number
      - `status` (text) - active, inactive, suspended
      - `devices_count` (integer) - Number of connected devices
      - `subscription_id` (uuid, foreign key to subscriptions)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `customers` table
    - Add policy for admins to view their customers
*/

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid NOT NULL REFERENCES admin_profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  status text DEFAULT 'active' CHECK (status = ANY (ARRAY['active', 'inactive', 'suspended'])),
  devices_count integer DEFAULT 0,
  subscription_id uuid REFERENCES subscriptions(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view their customers"
  ON customers FOR SELECT
  TO authenticated
  USING (admin_id = auth.uid());

CREATE POLICY "Admins can create customers"
  ON customers FOR INSERT
  TO authenticated
  WITH CHECK (admin_id = auth.uid());

CREATE POLICY "Admins can update their customers"
  ON customers FOR UPDATE
  TO authenticated
  USING (admin_id = auth.uid())
  WITH CHECK (admin_id = auth.uid());

CREATE POLICY "Admins can delete their customers"
  ON customers FOR DELETE
  TO authenticated
  USING (admin_id = auth.uid());