import { Shield, Activity, AlertTriangle, FileText, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: Shield,
      title: 'Security Awareness',
      description: 'Monitor and track potential security threats in real-time to protect your network.',
    },
    {
      icon: AlertTriangle,
      title: 'Malicious Activity Detection',
      description: 'Automatically detect and alert suspicious activities and unauthorized access attempts.',
    },
    {
      icon: Activity,
      title: 'Bandwidth Abuse Monitoring',
      description: 'Track bandwidth usage patterns and identify users consuming excessive resources.',
    },
    {
      icon: FileText,
      title: 'Legal Protection Through Logs',
      description: 'Maintain comprehensive activity logs for compliance and legal documentation purposes.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">PWMSE</span>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Admin Login
            </button>
          </div>
        </div>
      </nav>

      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Piso WiFi Monitoring &<br />Security Extension
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              A comprehensive security and monitoring dashboard that integrates with your existing
              Piso WiFi platform (JDM, AdoboSoft, LPB, and more) to provide enhanced protection
              and insights.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Go to Admin Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose PWMSE?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Not a Payment System
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                PWMSE is designed to work alongside your existing Piso WiFi platform.
                We don't replace your payment system—we enhance it with powerful security
                monitoring and threat detection capabilities.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  JDM Compatible
                </span>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  AdoboSoft Compatible
                </span>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  LPB Compatible
                </span>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  Universal Integration
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Secure Your Network?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Start monitoring your Piso WiFi network today with advanced security features.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
            >
              Access Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p>&copy; 2026 PWMSE - Piso WiFi Monitoring & Security Extension</p>
            <p className="mt-2">Enhancing security for Piso WiFi networks</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
