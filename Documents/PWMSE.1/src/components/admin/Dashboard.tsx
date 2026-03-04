import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Server, AlertTriangle, TrendingUp, Wifi, Clock } from 'lucide-react';

interface Stats {
  totalDevices: number;
  activeAlerts: number;
  suspiciousDevices: number;
  normalTrafficRatio: number;
}

interface NetworkStatus {
  isOnline: boolean;
  lastLogUpdate: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalDevices: 0,
    activeAlerts: 0,
    suspiciousDevices: 0,
    normalTrafficRatio: 0,
  });
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isOnline: false,
    lastLogUpdate: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [devicesRes, alertsRes, statusRes] = await Promise.all([
          supabase.from('devices').select('*'),
          supabase.from('security_alerts').select('*').eq('is_resolved', false),
          supabase.from('network_status').select('*').maybeSingle(),
        ]);

        if (devicesRes.data && alertsRes.data && statusRes.data) {
          const allDevices = devicesRes.data;
          const suspiciousCount = allDevices.filter(
            (d: any) => d.risk_level === 'high' || d.risk_level === 'critical'
          ).length;
          const activeDevices = allDevices.filter((d: any) => d.is_active).length;
          const normalCount = allDevices.filter((d: any) => d.risk_level === 'low').length;
          const totalRatio = allDevices.length > 0 ? Math.round((normalCount / allDevices.length) * 100) : 0;

          setStats({
            totalDevices: allDevices.length,
            activeAlerts: alertsRes.data.length,
            suspiciousDevices: suspiciousCount,
            normalTrafficRatio: totalRatio,
          });

          setNetworkStatus({
            isOnline: statusRes.data?.is_online ?? true,
            lastLogUpdate: statusRes.data?.last_log_update
              ? new Date(statusRes.data.last_log_update).toLocaleTimeString()
              : 'N/A',
          });
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      label: 'Total Connected Devices',
      value: stats.totalDevices,
      icon: Server,
      color: 'blue',
      metadata: 'Network metadata',
    },
    {
      label: 'Active Alerts',
      value: stats.activeAlerts,
      icon: AlertTriangle,
      color: 'red',
      metadata: 'Unresolved incidents',
    },
    {
      label: 'Suspicious Devices',
      value: stats.suspiciousDevices,
      icon: TrendingUp,
      color: 'orange',
      metadata: 'High/Critical risk',
    },
    {
      label: 'Normal Traffic',
      value: `${stats.normalTrafficRatio}%`,
      icon: Wifi,
      color: 'green',
      metadata: 'Low-risk devices',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Real-time network security monitoring and metadata analysis</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin">
            <Wifi className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-gray-600 mt-4">Loading dashboard data...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cards.map((card, index) => {
              const Icon = card.icon;
              const colorClasses = {
                blue: 'bg-blue-50 text-blue-600',
                red: 'bg-red-50 text-red-600',
                orange: 'bg-orange-50 text-orange-600',
                green: 'bg-green-50 text-green-600',
              };
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[card.color as keyof typeof colorClasses]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{card.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{card.value}</p>
                  <p className="text-xs text-gray-500">{card.metadata}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Network Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Network Status</span>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${networkStatus.isOnline ? 'bg-green-500' : 'bg-red-500'}`}
                    />
                    <span className={`font-semibold ${networkStatus.isOnline ? 'text-green-600' : 'text-red-600'}`}>
                      {networkStatus.isOnline ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Last Update
                  </span>
                  <span className="text-gray-900 font-semibold">{networkStatus.lastLogUpdate}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4">Metadata: Real-time network health snapshot</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
              <div className="space-y-3">
                {[
                  { label: 'Low Risk', value: Math.round((stats.normalTrafficRatio / 100) * (stats.totalDevices || 1)), color: 'bg-green-500' },
                  { label: 'Medium Risk', value: Math.max(0, stats.totalDevices - stats.suspiciousDevices - Math.round((stats.normalTrafficRatio / 100) * (stats.totalDevices || 1))), color: 'bg-yellow-500' },
                  { label: 'High/Critical Risk', value: stats.suspiciousDevices, color: 'bg-red-500' },
                ].map((risk, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{risk.label}</span>
                      <span className="text-sm font-semibold text-gray-900">{risk.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${risk.color}`}
                        style={{ width: `${stats.totalDevices > 0 ? (risk.value / stats.totalDevices) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">Metadata: Device risk level classification</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
