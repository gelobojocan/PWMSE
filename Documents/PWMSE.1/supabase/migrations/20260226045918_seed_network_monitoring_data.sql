/*
  # Seed Network Monitoring Mock Data

  This migration populates the monitoring system with realistic mock data for testing.
  
  1. Creates sample devices with various risk levels
  2. Creates sample network sessions for monitoring
  3. Creates sample security alerts
  4. Updates network status metadata
  
  All data is clearly labeled as metadata for demonstration purposes.
*/

-- Insert sample devices (metadata only - no actual network configuration)
INSERT INTO devices (ip_address, mac_address_hash, device_name, risk_level, is_active)
VALUES
  ('192.168.1.45', 'a1b2c3d4e5f6', 'Device-Office-01', 'low', true),
  ('192.168.1.67', 'f6e5d4c3b2a1', 'Device-Office-02', 'low', true),
  ('192.168.1.89', 'b2c3d4e5f6a1', 'Device-Guest-01', 'medium', true),
  ('192.168.1.102', 'c3d4e5f6a1b2', 'Device-Unknown-01', 'high', true),
  ('192.168.1.156', 'd4e5f6a1b2c3', 'Device-Suspicious-01', 'critical', true),
  ('192.168.1.203', 'e5f6a1b2c3d4', 'Device-Offline-01', 'low', false),
  ('192.168.1.78', 'f6a1b2c3d4e5', 'Device-Lab-01', 'medium', true),
  ('192.168.1.92', '1a2b3c4d5e6f', 'Device-Storage-01', 'low', true),
  ('192.168.1.134', '2b3c4d5e6f1a', 'Device-Network-01', 'high', true),
  ('192.168.1.210', '3c4d5e6f1a2b', 'Device-Router-01', 'critical', true)
ON CONFLICT (ip_address) DO NOTHING;

-- Insert sample network sessions (metadata only)
INSERT INTO network_sessions (device_id, session_start, session_duration_seconds, bandwidth_mb, risk_level)
SELECT id, now() - interval '2 hours', 7200, 156.5, 'low'
FROM devices WHERE ip_address = '192.168.1.45'
UNION ALL
SELECT id, now() - interval '1 hours', 3600, 89.2, 'low'
FROM devices WHERE ip_address = '192.168.1.67'
UNION ALL
SELECT id, now() - interval '45 minutes', 2700, 234.8, 'medium'
FROM devices WHERE ip_address = '192.168.1.89'
UNION ALL
SELECT id, now() - interval '30 minutes', 1800, 512.3, 'high'
FROM devices WHERE ip_address = '192.168.1.102'
UNION ALL
SELECT id, now() - interval '15 minutes', 900, 1024.7, 'critical'
FROM devices WHERE ip_address = '192.168.1.156'
UNION ALL
SELECT id, now() - interval '4 hours', 14400, 45.6, 'low'
FROM devices WHERE ip_address = '192.168.1.78'
UNION ALL
SELECT id, now() - interval '3 hours', 10800, 78.3, 'medium'
FROM devices WHERE ip_address = '192.168.1.92'
ON CONFLICT DO NOTHING;

-- Insert sample security alerts (metadata only)
INSERT INTO security_alerts (alert_type, risk_level, device_id, timestamp, description, recommended_action)
SELECT 'suspicious_dns', 'high', d.id, now() - interval '20 minutes', 
  'Suspicious DNS queries detected to known malware domains', 
  'Review DNS logs and consider blocking malicious domains'
FROM devices d WHERE d.ip_address = '192.168.1.102'
UNION ALL
SELECT 'port_scanning', 'critical', d.id, now() - interval '10 minutes',
  'Port scanning activity detected from device. Multiple connection attempts on different ports.',
  'Isolate device immediately and investigate for unauthorized access'
FROM devices d WHERE d.ip_address = '192.168.1.156'
UNION ALL
SELECT 'excessive_connections', 'high', d.id, now() - interval '15 minutes',
  'Device initiating excessive number of connections (450+ in 5 minutes)',
  'Monitor connection patterns and throttle if necessary'
FROM devices d WHERE d.ip_address = '192.168.1.134'
UNION ALL
SELECT 'traffic_spike', 'medium', d.id, now() - interval '25 minutes',
  'Unusual traffic spike detected. Bandwidth usage increased 300% above baseline.',
  'Check device for bandwidth-intensive applications'
FROM devices d WHERE d.ip_address = '192.168.1.89'
UNION ALL
SELECT 'phishing_domain', 'high', d.id, now() - interval '35 minutes',
  'Connection attempt to known phishing domain detected',
  'Block domain at firewall and notify user'
FROM devices d WHERE d.ip_address = '192.168.1.45'
UNION ALL
SELECT 'suspicious_dns', 'medium', d.id, now() - interval '45 minutes',
  'DNS query for suspicious domain observed',
  'Monitor and log for pattern analysis'
FROM devices d WHERE d.ip_address = '192.168.1.67'
ON CONFLICT DO NOTHING;

-- Update network status (metadata only - sample snapshot)
INSERT INTO network_status (is_online, last_log_update, total_connected_devices, active_alerts_count, suspicious_devices_count)
VALUES (true, now(), 8, 6, 2)
ON CONFLICT DO NOTHING;
