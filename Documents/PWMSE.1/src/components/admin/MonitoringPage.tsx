import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Search, ChevronDown, Radio, Clock, Wifi } from 'lucide-react';

interface Device {
  id: string;
  ip_address: string;
  mac_address_hash: string;
  device_name: string;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  is_active: boolean;
  last_seen: string;
}

interface Session {
  id: string;
  device_id: string;
  session_start: string;
  session_duration_seconds: number;
  bandwidth_mb: number;
  risk_level: string;
}

interface DisplayDevice extends Device {
  session?: Session;
}

export default function MonitoringPage() {
  const [devices, setDevices] = useState<DisplayDevice[]>([]);
  const [filteredDevices, setFilteredDevices] = useState<DisplayDevice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'risk' | 'bandwidth'>('name');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMonitoringData = async () => {
      try {
        const [devicesRes, sessionsRes] = await Promise.all([
          supabase.from('devices').select('*').order('device_name'),
          supabase.from('network_sessions').select('*'),
        ]);

        if (devicesRes.data && sessionsRes.data) {
          const devicesWithSessions = devicesRes.data.map((device: Device) => ({
            ...device,
            session: sessionsRes.data.find((s: Session) => s.device_id === device.id),
          }));

          setDevices(devicesWithSessions);
        }
      } catch (error) {
        console.error('Error fetching monitoring data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMonitoringData();
    const interval = setInterval(fetchMonitoringData, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let filtered = devices.filter((device) => {
      const matchesSearch =
        device.ip_address.includes(searchTerm) ||
        device.device_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.mac_address_hash.includes(searchTerm);

      const matchesRisk = riskFilter === 'all' || device.risk_level === riskFilter;

      return matchesSearch && matchesRisk;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'risk') {
        const riskOrder = { low: 0, medium: 1, high: 2, critical: 3 };
        return riskOrder[b.risk_level] - riskOrder[a.risk_level];
      } else if (sortBy === 'bandwidth') {
        const bwA = a.session?.bandwidth_mb || 0;
        const bwB = b.session?.bandwidth_mb || 0;
        return bwB - bwA;
      }
      return a.device_name.localeCompare(b.device_name);
    });

    setFilteredDevices(filtered);
  }, [devices, searchTerm, riskFilter, sortBy]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatSessionDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    return `${Math.floor(seconds / 3600)}h`;
  };

  const formatLastSeen = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Network Monitoring</h1>
        <p className="text-gray-600">Real-time network metadata and session information</p>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by IP, name, or MAC..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
            <option value="critical">Critical Risk</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="name">Sort: Device Name</option>
            <option value="risk">Sort: Risk Level</option>
            <option value="bandwidth">Sort: Bandwidth</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <Radio className="w-8 h-8 text-blue-600 mx-auto mb-4 animate-spin" />
            <p className="text-gray-600">Loading monitoring data...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Device Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">IP Address</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">MAC (Hashed)</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Session Start</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Bandwidth (MB)</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {filteredDevices.map((device) => (
                  <tr key={device.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${device.is_active ? 'bg-green-500' : 'bg-gray-400'}`} />
                        <span className="text-gray-900 font-medium">{device.device_name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-700 font-mono text-sm">{device.ip_address}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-600 font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                        {device.mac_address_hash}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-gray-700">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">
                          {device.session ? formatLastSeen(device.session.session_start) : 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-700">
                        {device.session ? formatSessionDuration(device.session.session_duration_seconds) : '-'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Wifi className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900 font-semibold">
                          {device.session ? device.session.bandwidth_mb.toFixed(1) : '0'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(device.risk_level)}`}>
                        {device.risk_level.charAt(0).toUpperCase() + device.risk_level.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredDevices.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600">No devices found matching your filters.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <strong>Metadata Label:</strong> All data displayed here represents network metadata (IP addresses, MAC hashes, session times, bandwidth usage, and connection durations) collected for network monitoring and security purposes.
        </p>
      </div>
    </div>
  );
}
