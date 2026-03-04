/*
  # Seed Sample Customers

  1. Sample Data
    - Add 8 different customers with various statuses and device counts
    - Link customers to existing admin profile and subscriptions
    - Provides realistic customer data for dashboard display
*/

DO $$
DECLARE
  admin_id uuid;
  subscription_id uuid;
BEGIN
  -- Get the first admin ID
  SELECT id INTO admin_id FROM admin_profiles LIMIT 1;
  
  -- Get a subscription ID if available
  SELECT id INTO subscription_id FROM subscriptions LIMIT 1;

  IF admin_id IS NOT NULL THEN
    INSERT INTO customers (admin_id, name, email, phone, status, devices_count, subscription_id, created_at) VALUES
      (admin_id, 'Acme Corporation', 'contact@acme.com', '+63-2-1234-5678', 'active', 12, subscription_id, now() - INTERVAL '90 days'),
      (admin_id, 'TechStart Inc', 'security@techstart.com', '+63-917-555-0123', 'active', 8, subscription_id, now() - INTERVAL '60 days'),
      (admin_id, 'Global Finance Ltd', 'admin@globalfinance.com', '+63-2-8765-4321', 'active', 25, subscription_id, now() - INTERVAL '30 days'),
      (admin_id, 'Digital Solutions PH', 'ops@digitalsolutions.ph', '+63-918-777-0456', 'active', 5, subscription_id, now() - INTERVAL '15 days'),
      (admin_id, 'Enterprise Systems', 'contact@enterprisesys.com', '+63-2-9999-8888', 'active', 18, subscription_id, now() - INTERVAL '45 days'),
      (admin_id, 'CloudBase Analytics', 'support@cloudbase.com', '+63-919-333-0789', 'inactive', 3, subscription_id, now() - INTERVAL '120 days'),
      (admin_id, 'NetSecure Asia', 'hello@netsecure.asia', '+63-917-444-0321', 'active', 22, subscription_id, now() - INTERVAL '20 days'),
      (admin_id, 'InfoGuard Solutions', 'team@infoguard.com', '+63-2-5555-6666', 'suspended', 7, subscription_id, now() - INTERVAL '10 days');
  END IF;
END $$;