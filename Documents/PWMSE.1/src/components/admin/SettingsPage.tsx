import { useState, useEffect } from 'react';
import { Settings, Bell, Clock, Save, RotateCcw } from 'lucide-react';

interface SettingsState {
  dnsMonitoring: boolean;
  connectionMonitoring: boolean;
  trafficMonitoring: boolean;
  portScanMonitoring: boolean;
  alertThreshold: number;
  logRetention: string;
  emailNotifications: boolean;
  criticalAlertsOnly: boolean;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsState>({
    dnsMonitoring: true,
    connectionMonitoring: true,
    trafficMonitoring: true,
    portScanMonitoring: true,
    alertThreshold: 75,
    logRetention: '90',
    emailNotifications: true,
    criticalAlertsOnly: false,
  });

  const [originalSettings, setOriginalSettings] = useState<SettingsState>(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem('pwmse_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(parsed);
        setOriginalSettings(parsed);
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    }
  }, []);

  const handleToggle = (key: keyof SettingsState) => {
    setSettings((prev) => ({
      ...prev,
      [key]: typeof prev[key] === 'boolean' ? !prev[key] : prev[key],
    }));
  };

  const handleSliderChange = (value: number) => {
    setSettings((prev) => ({
      ...prev,
      alertThreshold: value,
    }));
  };

  const handleRetentionChange = (value: string) => {
    setSettings((prev) => ({
      ...prev,
      logRetention: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem('pwmse_settings', JSON.stringify(settings));
    setOriginalSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setSettings(originalSettings);
  };

  const hasChanges = JSON.stringify(settings) !== JSON.stringify(originalSettings);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Configure monitoring modules and alert preferences</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            Monitoring Modules
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">DNS Query Monitoring</h3>
                <p className="text-sm text-gray-600">Monitor and analyze DNS requests for suspicious patterns</p>
              </div>
              <button
                onClick={() => handleToggle('dnsMonitoring')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.dnsMonitoring ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.dnsMonitoring ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Connection Activity Monitoring</h3>
                <p className="text-sm text-gray-600">Track device connections and session patterns</p>
              </div>
              <button
                onClick={() => handleToggle('connectionMonitoring')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.connectionMonitoring ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.connectionMonitoring ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Traffic Analysis</h3>
                <p className="text-sm text-gray-600">Analyze bandwidth usage and detect traffic anomalies</p>
              </div>
              <button
                onClick={() => handleToggle('trafficMonitoring')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.trafficMonitoring ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.trafficMonitoring ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Port Scanning Detection</h3>
                <p className="text-sm text-gray-600">Detect unauthorized port scanning attempts</p>
              </div>
              <button
                onClick={() => handleToggle('portScanMonitoring')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.portScanMonitoring ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.portScanMonitoring ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            Alert Configuration
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Alert Sensitivity Threshold: <span className="text-blue-600 font-semibold">{settings.alertThreshold}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.alertThreshold}
                onChange={(e) => handleSliderChange(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Less Sensitive (More alerts)</span>
                <span>More Sensitive (Fewer alerts)</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Log Retention Duration</label>
              <select
                value={settings.logRetention}
                onChange={(e) => handleRetentionChange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7">7 Days</option>
                <option value="30">30 Days</option>
                <option value="60">60 Days</option>
                <option value="90">90 Days</option>
                <option value="180">180 Days</option>
                <option value="365">1 Year</option>
              </select>
              <p className="text-xs text-gray-600 mt-2">
                Logs older than the selected duration are automatically deleted to protect privacy and reduce storage.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            Notification Preferences
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Email Notifications</h3>
                <p className="text-sm text-gray-600">Receive alerts via email for security incidents</p>
              </div>
              <button
                onClick={() => handleToggle('emailNotifications')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.emailNotifications ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.emailNotifications ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Critical Alerts Only</h3>
                <p className="text-sm text-gray-600">Only send notifications for high/critical risk incidents</p>
              </div>
              <button
                onClick={() => handleToggle('criticalAlertsOnly')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  settings.criticalAlertsOnly ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.criticalAlertsOnly ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 sticky bottom-4">
          {saved && (
            <div className="flex-1 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-600 rounded-full" />
              <span className="text-sm font-medium text-green-800">Settings saved successfully</span>
            </div>
          )}
          {hasChanges && (
            <>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium ml-auto"
              >
                <Save className="w-5 h-5" />
                Save Settings
              </button>
            </>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>How Settings Work:</strong> Enable or disable monitoring modules to focus on specific threats. Adjust alert sensitivity and log retention to balance security coverage with privacy concerns. All configuration changes are saved locally.
          </p>
        </div>
      </div>
    </div>
  );
}
