import { BarChart3, Radio, AlertTriangle, TrendingUp, Settings, Lock, CreditCard, Users } from 'lucide-react';

interface AdminNavProps {
  currentPage: 'dashboard' | 'monitoring' | 'alerts' | 'analytics' | 'settings' | 'privacy' | 'subscription' | 'customers';
  onPageChange: (page: 'dashboard' | 'monitoring' | 'alerts' | 'analytics' | 'settings' | 'privacy' | 'subscription' | 'customers') => void;
}

export default function AdminNav({ currentPage, onPageChange }: AdminNavProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'monitoring', label: 'Monitoring', icon: Radio },
    { id: 'alerts', label: 'Security Alerts', icon: AlertTriangle },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'privacy', label: 'Privacy & Compliance', icon: Lock },
  ] as const;

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-0 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id as any)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
