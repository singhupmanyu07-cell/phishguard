import { useState } from 'react';
import { Bell, FileBarChart, Mail, Calendar, Download, Slack } from 'lucide-react';

export default function AlertsReports() {
  const [alerts, setAlerts] = useState({
    email: true,
    dailySummary: false,
    slack: true
  });

  const toggleAlert = (key) => setAlerts(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Alerts & Reports</h1>
        <p className="mt-2 text-slate-600">Configure your organization's notification settings and generate custom analytical reports.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
            <div className="p-2 bg-phishguard-100 rounded-lg">
              <Bell className="w-5 h-5 text-phishguard-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Alert Configuration</h2>
          </div>
          <div className="p-6 flex-1 flex flex-col gap-6">
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Critical Email Alerts</h3>
                  <p className="text-xs text-slate-500 mt-1">Receive immediate notifications for high-risk threats.</p>
                </div>
              </div>
              <button 
                onClick={() => toggleAlert('email')}
                className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-phishguard-500 focus:ring-offset-2 ${alerts.email ? 'bg-phishguard-600' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform shadow-sm ${alerts.email ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Daily Summaries</h3>
                  <p className="text-xs text-slate-500 mt-1">A consolidated digest of all scan activities sent at 8:00 AM.</p>
                </div>
              </div>
              <button 
                onClick={() => toggleAlert('dailySummary')}
                className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-phishguard-500 focus:ring-offset-2 ${alerts.dailySummary ? 'bg-phishguard-600' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform shadow-sm ${alerts.dailySummary ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                  <Slack className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Slack Notifications</h3>
                  <p className="text-xs text-slate-500 mt-1">Push alerts directly to your configured #security channel.</p>
                </div>
              </div>
              <button 
                onClick={() => toggleAlert('slack')}
                className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-phishguard-500 focus:ring-offset-2 ${alerts.slack ? 'bg-phishguard-600' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform shadow-sm ${alerts.slack ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
            <button className="px-5 py-2 bg-slate-900 text-white font-medium rounded-lg text-sm hover:bg-slate-800 transition-colors">
              Save Preferences
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileBarChart className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Report Generator</h2>
          </div>
          <div className="p-6 flex-1 flex flex-col gap-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Start Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-phishguard-500/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">End Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-phishguard-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Export Format</label>
                <select className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-phishguard-500/50 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%20%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%207.5L10%2012.5L15%207.5%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_10px_center]">
                  <option value="pdf">Detailed PDF Report</option>
                  <option value="csv">Raw CSV Data</option>
                  <option value="json">JSON Export</option>
                </select>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Included Metrics</label>
                <div className="flex flex-wrap gap-2">
                  {['Scan History', 'Threat Distribution', 'User Activity', 'False Positives'].map(metric => (
                    <span key={metric} className="inline-flex items-center px-2.5 py-1 rounded bg-phishguard-50 text-phishguard-700 text-xs font-medium border border-phishguard-100 cursor-pointer hover:bg-phishguard-100 transition-colors">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-200">
            <button className="w-full py-3 bg-phishguard-600 hover:bg-phishguard-700 text-white font-semibold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 shadow-sm">
              <Download className="w-4 h-4" />
              Generate & Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
