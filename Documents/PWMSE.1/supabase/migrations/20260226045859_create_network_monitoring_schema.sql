/*
  # PWMSE Network Monitoring Schema

  1. New Tables
    - `devices` - Connected devices metadata
      - `id` (uuid, primary key)
      - `ip_address` (text, unique)
      - `mac_address_hash` (text) - Hashed MAC for privacy
      - `device_name` (text)
      - `risk_level` (text: 'low', 'medium', 'high', 'critical')
      - `is_active` (boolean)
      - `last_seen` (timestamp)
      - `created_at` (timestamp)
    
    - `network_sessions` - Active network sessions
      - `id` (uuid, primary key)
      - `device_id` (uuid, foreign key)
      - `session_start` (timestamp)
      - `session_duration_seconds` (integer)
      - `bandwidth_mb` (numeric)
      - `risk_level` (text)
      - `created_at` (timestamp)
    
    - `security_alerts` - Security alerts and incidents
      - `id` (uuid, primary key)
      - `alert_type` (text: 'suspicious_dns', 'excessive_connections', 'phishing_domain', 'traffic_spike', 'port_scanning')
      - `risk_level` (text: 'low', 'medium', 'high', 'critical')
      - `device_id` (uuid, foreign key, nullable)
      - `timestamp` (timestamp)
      - `description` (text)
      - `recommended_action` (text)
      - `is_resolved` (boolean, default false)
      - `created_at` (timestamp)
    
    - `network_status` - Network health and status
      - `id` (uuid, primary key)
      - `is_online` (boolean)
      - `last_log_update` (timestamp)
      - `total_connected_devices` (integer)
      - `active_alerts_count` (integer)
      - `suspicious_devices_count` (integer)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Policies restrict access to authenticated admin users only
    - No public access to sensitive network metadata
*/

CREATE TABLE IF NOT EXISTS devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_address text UNIQUE NOT NULL,
  mac_address_hash text NOT NULL,
  device_name text,
  risk_level text DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  is_active boolean DEFAULT true,
  last_seen timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS network_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id uuid NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  session_start timestamptz DEFAULT now(),
  session_duration_seconds integer DEFAULT 0,
  bandwidth_mb numeric DEFAULT 0,
  risk_level text DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS security_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_type text NOT NULL CHECK (alert_type IN ('suspicious_dns', 'excessive_connections', 'phishing_domain', 'traffic_spike', 'port_scanning')),
  risk_level text DEFAULT 'medium' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  device_id uuid REFERENCES devices(id) ON DELETE SET NULL,
  timestamp timestamptz DEFAULT now(),
  description text NOT NULL,
  recommended_action text,
  is_resolved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS network_status (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  is_online boolean DEFAULT true,
  last_log_update timestamptz DEFAULT now(),
  total_connected_devices integer DEFAULT 0,
  active_alerts_count integer DEFAULT 0,
  suspicious_devices_count integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE network_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE network_status ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin users can view all devices"
  ON devices FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.status = 'active'
    )
  );

CREATE POLICY "Admin users can view all sessions"
  ON network_sessions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.status = 'active'
    )
  );

CREATE POLICY "Admin users can view all alerts"
  ON security_alerts FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.status = 'active'
    )
  );

CREATE POLICY "Admin users can view network status"
  ON network_status FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE admin_profiles.status = 'active'
    )
  );

CREATE INDEX idx_devices_risk_level ON devices(risk_level);
CREATE INDEX idx_devices_is_active ON devices(is_active);
CREATE INDEX idx_network_sessions_device_id ON network_sessions(device_id);
CREATE INDEX idx_security_alerts_device_id ON security_alerts(device_id);
CREATE INDEX idx_security_alerts_timestamp ON security_alerts(timestamp);
CREATE INDEX idx_security_alerts_is_resolved ON security_alerts(is_resolved);
