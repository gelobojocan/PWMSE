import { Shield, Eye, Lock, Trash2, Zap, CheckCircle } from 'lucide-react';

export default function PrivacyCompliancePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy & Compliance</h1>
        <p className="text-gray-600">Understanding how PWMSE handles network data responsibly</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-start gap-4 mb-4">
            <Lock className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">What We Do NOT Collect</h2>
              <div className="space-y-3">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-1 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    User Passwords
                  </h3>
                  <p className="text-sm text-green-800">
                    We never collect, store, or access any user passwords or authentication credentials. Each user's login credentials are managed securely and separately.
                  </p>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-1 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Messages or Communications
                  </h3>
                  <p className="text-sm text-green-800">
                    We do not monitor, intercept, or store any personal messages, emails, chat conversations, or other user communications. No content analysis is performed.
                  </p>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-1 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Personal Identifiable Information (PII)
                  </h3>
                  <p className="text-sm text-green-800">
                    Names, addresses, phone numbers, email addresses, and other personal identifiers are not tracked or stored by the network monitoring system.
                  </p>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-1 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Website Browsing History
                  </h3>
                  <p className="text-sm text-green-800">
                    While we analyze DNS patterns for security threats, we do not create or maintain browsing history profiles. URL contents are not inspected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-start gap-4 mb-4">
            <Eye className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">What We DO Monitor (Metadata Only)</h2>
              <div className="space-y-3">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">IP Addresses</h3>
                  <p className="text-sm text-blue-800">
                    Network identifiers to track device connections and network topology. Used only for network administration and security purposes.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">MAC Addresses (Hashed)</h3>
                  <p className="text-sm text-blue-800">
                    Device identifiers are hashed for privacy protection. Used to identify and track unique devices on the network without exposing raw MAC addresses.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">Session Timing & Duration</h3>
                  <p className="text-sm text-blue-800">
                    Connection start times and session lengths. Helps identify unusual connection patterns that may indicate security threats.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">Bandwidth Usage</h3>
                  <p className="text-sm text-blue-800">
                    Data transmission volume per device. Used to detect anomalies like data exfiltration or unusual download/upload patterns.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">DNS Queries (Patterns Only)</h3>
                  <p className="text-sm text-blue-800">
                    Domain names are analyzed for pattern matching against known malicious domains. Individual query contents are not stored.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-1">Connection Attempts</h3>
                  <p className="text-sm text-blue-800">
                    Frequency and patterns of connections to detect port scanning, brute force attacks, or other reconnaissance activity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-start gap-4 mb-4">
            <Zap className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Data Usage Purpose</h2>
              <p className="text-gray-700 mb-4">
                All monitored data is used exclusively for legitimate security purposes:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">→</span>
                  <span className="text-gray-700"><strong>Threat Detection:</strong> Identifying suspicious network activity and potential security breaches</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">→</span>
                  <span className="text-gray-700"><strong>Incident Response:</strong> Providing administrators with alerts to respond to security incidents</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">→</span>
                  <span className="text-gray-700"><strong>Network Health:</strong> Monitoring overall network performance and health metrics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">→</span>
                  <span className="text-gray-700"><strong>Compliance Reporting:</strong> Generating reports for security compliance requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">→</span>
                  <span className="text-gray-700"><strong>Never for:</strong> Marketing, user profiling, behavior tracking, or sharing with third parties</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-start gap-4 mb-4">
            <Trash2 className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Automatic Data Deletion</h2>
              <p className="text-gray-700 mb-4">
                PWMSE automatically deletes logs based on your configured retention period:
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-red-800">
                  <strong>Default Retention:</strong> 90 days from collection date
                </p>
              </div>
              <p className="text-gray-700 mb-3">
                You can adjust this in Settings to any of these options:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['7 Days', '30 Days', '60 Days', '90 Days', '180 Days', '1 Year'].map((option) => (
                  <div key={option} className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-center">
                    <p className="text-sm font-medium text-gray-900">{option}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                After the retention period expires, all network logs and metadata for that period are permanently deleted from all systems.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-start gap-4 mb-4">
            <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Security & Compliance Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    End-to-End Encryption
                  </h3>
                  <p className="text-sm text-gray-700">All data transmitted and stored is encrypted</p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Access Control
                  </h3>
                  <p className="text-sm text-gray-700">Only authorized admins can view network data</p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Audit Logging
                  </h3>
                  <p className="text-sm text-gray-700">Admin actions are logged for accountability</p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    Data Minimization
                  </h3>
                  <p className="text-sm text-gray-700">Only essential metadata is collected</p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    No Third-Party Sharing
                  </h3>
                  <p className="text-sm text-gray-700">Data never leaves your network</p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    GDPR Compliant
                  </h3>
                  <p className="text-sm text-gray-700">Privacy-by-design architecture</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Summary</h3>
          <p className="text-gray-700 mb-4">
            PWMSE is designed with privacy at its core. We collect only the network metadata necessary for security monitoring and explicitly exclude any personal data, content, or communications. All data has an automatic expiration date, giving you full control over data retention.
          </p>
          <p className="text-sm text-gray-600">
            <strong>In simple terms:</strong> PWMSE watches network activity for security threats, not people. We never see what you're doing online, only that the network is being used safely.
          </p>
        </div>
      </div>
    </div>
  );
}
