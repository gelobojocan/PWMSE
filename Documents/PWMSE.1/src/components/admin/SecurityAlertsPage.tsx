import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Search, AlertTriangle, CheckCircle, Clock, Shield } from 'lucide-react';

interface Alert {
  id: string;
  alert_type: 'suspicious_dns' | 'excessive_connections' | 'phishing_domain' | 'traffic_spike' | 'port_scanning';
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  device_id: string | null;
  timestamp: string;
  description: string;
  recommended_action: string;
  is_resolved: boolean;
}

export default function SecurityAlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filteredAlerts, setFilteredAlerts] = useState<Alert[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'resolved'>('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const { data } = await supabase
          .from('security_alerts')
          .select('*')
          .order('timestamp', { ascending: false });

        if (data) {
          setAlerts(data);
        }
      } catch (error) {
        console.error('Error fetching alerts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let filtered = alerts.filter((alert) => {
      const matchesSearch =
        alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.alert_type.includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && !alert.is_resolved) ||
        (statusFilter === 'resolved' && alert.is_resolved);

      const matchesType = typeFilter === 'all' || alert.alert_type === typeFilter;
      const matchesRisk = riskFilter === 'all' || alert.risk_level === riskFilter;

      return matchesSearch && matchesStatus && matchesType && matchesRisk;
    });

    setFilteredAlerts(filtered);
  }, [alerts, searchTerm, statusFilter, typeFilter, riskFilter]);

  const getAlertTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      suspicious_dns: 'Suspicious DNS',
      excessive_connections: 'Excessive Connections',
      phishing_domain: 'Phishing Domain',
      traffic_spike: 'Traffic Spike',
      port_scanning: 'Port Scanning',
    };
    return labels[type] || type;
  };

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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'port_scanning':
        return '🔍';
      case 'phishing_domain':
        return '🎣';
      case 'suspicious_dns':
        return '🌐';
      case 'excessive_connections':
        return '📊';
      case 'traffic_spike':
        return '📈';
      default:
        return '⚠️';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);

    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const handleResolveAlert = async (alertId: string) => {
    try {
      await supabase
        .from('security_alerts')
        .update({ is_resolved: true })
        .eq('id', alertId);

      setAlerts(alerts.map((alert) => (alert.id === alertId ? { ...alert, is_resolved: true } : alert)));
    } catch (error) {
      console.error('Error resolving alert:', error);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Security Alerts</h1>
        <p className="text-gray-600">Monitor and manage network security incidents</p>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="resolved">Resolved</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="suspicious_dns">Suspicious DNS</option>
            <option value="excessive_connections">Excessive Connections</option>
            <option value="phishing_domain">Phishing Domain</option>
            <option value="traffic_spike">Traffic Spike</option>
            <option value="port_scanning">Port Scanning</option>
          </select>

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
        </div>

        {loading ? (
          <div className="text-center py-12">
            <AlertTriangle className="w-8 h-8 text-orange-600 mx-auto mb-4 animate-pulse" />
            <p className="text-gray-600">Loading alerts...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`border rounded-lg p-4 transition-all ${
                  alert.is_resolved
                    ? 'bg-gray-50 border-gray-200 opacity-75'
                    : 'bg-white border-orange-200 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="text-2xl mt-1">{getTypeIcon(alert.alert_type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{getAlertTypeLabel(alert.alert_type)}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(alert.risk_level)}`}>
                          {alert.risk_level.charAt(0).toUpperCase() + alert.risk_level.slice(1)}
                        </span>
                        {alert.is_resolved && (
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Resolved
                          </span>
                        )}
                      </div>
                      <p className="text-gray-700 text-sm mb-2">{alert.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{formatTime(alert.timestamp)}</span>
                        </div>
                        {alert.device_id && (
                          <div className="flex items-center gap-1">
                            <Shield className="w-3 h-3" />
                            <span>ID: {alert.device_id.slice(0, 8)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleResolveAlert(alert.id)}
                    disabled={alert.is_resolved}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      alert.is_resolved
                        ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    }`}
                  >
                    {alert.is_resolved ? 'Resolved' : 'Resolve'}
                  </button>
                </div>

                <div className="bg-gray-50 rounded p-3 mb-0">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Recommended Action:</p>
                  <p className="text-sm text-gray-700">{alert.recommended_action}</p>
                </div>
              </div>
            ))}

            {filteredAlerts.length === 0 && (
              <div className="text-center py-12">
                <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No alerts found matching your filters.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Alert Types:</strong> Suspicious DNS (domain anomalies), Excessive Connections (abnormal connection counts), Phishing Domains (malicious sites), Traffic Spikes (bandwidth anomalies), Port Scanning (reconnaissance activity).
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-900">
            <strong>Metadata Label:</strong> All alerts are generated from network metadata analysis and represent detected security incidents requiring attention.
          </p>
        </div>
      </div>
    </div>
  );
}
