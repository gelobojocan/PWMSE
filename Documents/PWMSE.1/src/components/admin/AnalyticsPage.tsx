import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { BarChart3, TrendingUp, Download, Calendar, AlertCircle } from 'lucide-react';

interface TrafficData {
  hour: number;
  bandwidth: number;
}

interface Device {
  name: string;
  bandwidth: number;
  percentage: number;
}

interface AlertFrequency {
  type: string;
  count: number;
  icon: string;
}

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [topDevices, setTopDevices] = useState<Device[]>([]);
  const [alertFrequency, setAlertFrequency] = useState<AlertFrequency[]>([]);
  const [totalBandwidth, setTotalBandwidth] = useState(0);
  const [dateRange, setDateRange] = useState('7d');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [sessionsRes, alertsRes] = await Promise.all([
          supabase.from('network_sessions').select('device_id, bandwidth_mb').order('bandwidth_mb', { ascending: false }).limit(5),
          supabase.from('security_alerts').select('alert_type').eq('is_resolved', false),
        ]);

        if (sessionsRes.data) {
          const totalBw = sessionsRes.data.reduce((sum, s: any) => sum + (s.bandwidth_mb || 0), 0);
          setTotalBandwidth(totalBw);

          const devices = sessionsRes.data.map((session: any, idx: number) => ({
            name: `Device ${idx + 1}`,
            bandwidth: session.bandwidth_mb || 0,
            percentage: totalBw > 0 ? Math.round((session.bandwidth_mb / totalBw) * 100) : 0,
          }));

          setTopDevices(devices);
        }

        if (alertsRes.data) {
          const alertCounts: Record<string, number> = {};
          alertsRes.data.forEach((alert: any) => {
            alertCounts[alert.alert_type] = (alertCounts[alert.alert_type] || 0) + 1;
          });

          const alertIcons: Record<string, string> = {
            suspicious_dns: '🌐',
            excessive_connections: '📊',
            phishing_domain: '🎣',
            traffic_spike: '📈',
            port_scanning: '🔍',
          };

          const alertLabels: Record<string, string> = {
            suspicious_dns: 'Suspicious DNS',
            excessive_connections: 'Excessive Connections',
            phishing_domain: 'Phishing Domains',
            traffic_spike: 'Traffic Spikes',
            port_scanning: 'Port Scanning',
          };

          const frequency = Object.entries(alertCounts).map(([type, count]) => ({
            type: alertLabels[type] || type,
            count,
            icon: alertIcons[type] || '⚠️',
          }));

          setAlertFrequency(frequency.sort((a, b) => b.count - a.count));
        }
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const generateMockTrafficData = () => {
    return Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      bandwidth: Math.floor(Math.random() * 100) + 20,
    }));
  };

  const trafficData = generateMockTrafficData();
  const maxTraffic = Math.max(...trafficData.map((d) => d.bandwidth));

  const handleDownloadReport = () => {
    const reportContent = `
PWMSE Network Report
Generated: ${new Date().toLocaleString()}
Date Range: Last ${dateRange === '7d' ? '7 Days' : dateRange === '30d' ? '30 Days' : '24 Hours'}

TRAFFIC SUMMARY
Total Bandwidth: ${totalBandwidth.toFixed(2)} MB
Top Devices:
${topDevices.map((d, i) => `  ${i + 1}. ${d.name}: ${d.bandwidth.toFixed(2)} MB (${d.percentage}%)`).join('\n')}

ALERT FREQUENCY
${alertFrequency.map((a) => `  ${a.icon} ${a.type}: ${a.count}`).join('\n')}

DATA CLASSIFICATION
This report contains network metadata only:
- Bandwidth usage statistics
- Device connection patterns
- Security alert summaries
- Traffic analysis

No personal data, content, or sensitive user information is included.
    `.trim();

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportContent));
    element.setAttribute('download', `pwmse-report-${new Date().toISOString().split('T')[0]}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
            <p className="text-gray-600">Network traffic analysis and security metrics</p>
          </div>
          <div className="flex gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
            <button
              onClick={handleDownloadReport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Download className="w-5 h-5" />
              Download Report
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading analytics data...</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Daily Traffic Summary</h2>
            <div className="flex items-end gap-1 h-48 bg-gray-50 p-6 rounded-lg">
              {trafficData.map((data, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t hover:from-blue-700 hover:to-blue-500 transition-colors"
                  style={{
                    height: `${(data.bandwidth / maxTraffic) * 100}%`,
                    minHeight: '4px',
                  }}
                  title={`${data.hour}:00 - ${data.bandwidth} MB`}
                />
              ))}
            </div>
            <div className="mt-4 flex justify-between text-xs text-gray-600">
              <span>00:00</span>
              <span>12:00</span>
              <span>23:00</span>
            </div>
            <p className="text-xs text-gray-500 mt-4">Metadata: Hourly bandwidth usage patterns</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Bandwidth Devices</h2>
              <div className="space-y-4">
                {topDevices.length > 0 ? (
                  topDevices.map((device, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">{device.name}</span>
                          <span className="text-sm font-semibold text-gray-700">{device.bandwidth.toFixed(2)} MB</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                            style={{ width: `${device.percentage}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-gray-600 w-12 text-right">{device.percentage}%</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600">No device data available</p>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-4">Metadata: Device bandwidth consumption ranking</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Alert Frequency</h2>
              <div className="space-y-3">
                {alertFrequency.length > 0 ? (
                  alertFrequency.map((alert, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{alert.icon}</span>
                        <span className="text-sm font-medium text-gray-900">{alert.type}</span>
                      </div>
                      <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                        {alert.count}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600">No alerts in selected period</p>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-4">Metadata: Security incident frequency distribution</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 mb-1">Total Bandwidth</p>
                  <p className="text-3xl font-bold text-blue-900">{totalBandwidth.toFixed(0)}</p>
                  <p className="text-xs text-blue-700 mt-1">MB transferred</p>
                </div>
                <TrendingUp className="w-12 h-12 text-blue-400 opacity-50" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-600 mb-1">Active Alerts</p>
                  <p className="text-3xl font-bold text-orange-900">
                    {alertFrequency.reduce((sum, a) => sum + a.count, 0)}
                  </p>
                  <p className="text-xs text-orange-700 mt-1">Unresolved incidents</p>
                </div>
                <AlertCircle className="w-12 h-12 text-orange-400 opacity-50" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 mb-1">Top Device</p>
                  <p className="text-3xl font-bold text-green-900">{topDevices[0]?.percentage || 0}%</p>
                  <p className="text-xs text-green-700 mt-1">Bandwidth share</p>
                </div>
                <BarChart3 className="w-12 h-12 text-green-400 opacity-50" />
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Report Contents:</strong> All reports contain network metadata only. This includes bandwidth usage, device connections, and alert summaries. No personal data, messages, or user content is included.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
