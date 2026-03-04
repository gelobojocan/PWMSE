import { useState } from 'react';
import { Shield, ArrowLeft, Activity, AlertTriangle, Wifi, TrendingUp, LogOut, BarChart3, Server, Radio } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getSession, logout } from '../lib/auth';
import AdminNav from '../components/AdminNav';
import Dashboard from '../components/admin/Dashboard';
import MonitoringPage from '../components/admin/MonitoringPage';
import SecurityAlertsPage from '../components/admin/SecurityAlertsPage';
import AnalyticsPage from '../components/admin/AnalyticsPage';
import SettingsPage from '../components/admin/SettingsPage';
import PrivacyCompliancePage from '../components/admin/PrivacyCompliancePage';
import SubscriptionPage from '../components/admin/SubscriptionPage';
import CustomersPage from '../components/admin/CustomersPage';

type AdminPage = 'dashboard' | 'monitoring' | 'alerts' | 'analytics' | 'settings' | 'privacy' | 'subscription' | 'customers';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const session = getSession();
  const [currentPage, setCurrentPage] = useState<AdminPage>('dashboard');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'monitoring':
        return <MonitoringPage />;
      case 'alerts':
        return <SecurityAlertsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'privacy':
        return <PrivacyCompliancePage />;
      case 'subscription':
        return <SubscriptionPage />;
      case 'customers':
        return <CustomersPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <div>
                <span className="text-xl font-bold text-gray-900 block">PWMSE Admin</span>
                <span className="text-xs text-gray-500">{session?.email}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AdminNav currentPage={currentPage} onPageChange={setCurrentPage} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
    </div>
  );
}
