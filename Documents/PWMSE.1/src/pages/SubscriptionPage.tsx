import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Clock, Home, LogOut } from 'lucide-react';
import { getSession, logout } from '../lib/auth';

export default function SubscriptionPage() {
  const navigate = useNavigate();
  const session = getSession();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const status = session?.subscriptionStatus;
  const expiryDate = session?.expiryDate ? new Date(session.expiryDate).toLocaleDateString() : 'N/A';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="px-4 py-6 border-b border-slate-700">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">PWMSE Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-12">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle size={32} className="text-white" />
              <h2 className="text-3xl font-bold text-white">Subscription Required</h2>
            </div>
            <p className="text-orange-100">Your subscription needs attention</p>
          </div>

          <div className="px-8 py-8 space-y-6">
            <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-600 mb-3">Account Information</h3>
              <div className="space-y-2">
                <p className="text-slate-700">
                  <span className="font-medium">Email:</span> {session?.email}
                </p>
                <p className="text-slate-700">
                  <span className="font-medium">Plan:</span> {session?.planName || 'N/A'}
                </p>
                <p className="text-slate-700">
                  <span className="font-medium">Expiry Date:</span> {expiryDate}
                </p>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 rounded p-4">
              <p className="text-slate-700">
                <span className="font-semibold text-slate-900">Subscription Status:</span>
              </p>
              <p className="mt-2 text-slate-600">
                {status === 'expired' && (
                  <span className="text-orange-700 font-semibold flex items-center gap-2 mt-1">
                    <Clock size={18} />
                    Your subscription has expired. Please renew to continue using PWMSE.
                  </span>
                )}
                {status === 'inactive' && (
                  <span className="text-red-700 font-semibold flex items-center gap-2 mt-1">
                    <AlertTriangle size={18} />
                    Your subscription is inactive. Contact support to reactivate.
                  </span>
                )}
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-6">
              <h3 className="font-semibold text-slate-900 mb-4">What's Next?</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span>Renew your subscription to regain full access to the monitoring dashboard</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">2.</span>
                  <span>Contact our support team for assistance with subscription issues</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">3.</span>
                  <span>Visit our billing page to manage your subscription and payment methods</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/')}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Home size={20} />
                Return Home
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-3 rounded-lg transition"
              >
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
