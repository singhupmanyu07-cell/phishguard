import { useState } from 'react';
import { Target, Activity, Zap, CheckCircle2, Database, Layers, RefreshCw } from 'lucide-react';

export default function ModelInfo() {
  const [activeTab, setActiveTab] = useState('data');
  const [isRetraining, setIsRetraining] = useState(false);

  const metrics = [
    { label: 'Accuracy', value: '98.7%', icon: Target, color: 'text-phishguard-600', bg: 'bg-phishguard-100' },
    { label: 'Recall', value: '99.1%', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'False Positive Rate', value: '1.2%', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Response Time', value: '<50ms', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-100' }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Model Intelligence</h1>
        <p className="mt-2 text-slate-600">Real-time performance metrics and architectural details of the PhishGuard detection engine.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-start space-x-4">
            <div className={`p-3 rounded-lg ${m.bg}`}>
              <m.icon className={`w-6 h-6 ${m.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{m.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{m.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('data')}
            className={`flex-1 py-4 px-6 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors duration-200 ${
              activeTab === 'data' ? 'border-phishguard-600 text-phishguard-600 bg-slate-50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Database className="w-4 h-4" />
            Training Data
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`flex-1 py-4 px-6 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors duration-200 ${
              activeTab === 'features' ? 'border-phishguard-600 text-phishguard-600 bg-slate-50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            Features
          </button>
          <button
            onClick={() => setActiveTab('retraining')}
            className={`flex-1 py-4 px-6 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors duration-200 ${
              activeTab === 'retraining' ? 'border-phishguard-600 text-phishguard-600 bg-slate-50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            Retraining
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'data' && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Dataset Sources</h3>
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-slate-900">PhishTank Directory</h4>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-green-100 text-green-700 rounded-full">Primary</span>
                  </div>
                  <p className="text-sm text-slate-600">Regularly updated community-driven dataset of confirmed phishing URLs, providing wide coverage of recent threats.</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-slate-900">OpenPhish Feed</h4>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full">Secondary</span>
                  </div>
                  <p className="text-sm text-slate-600">Commercial-grade intelligence feed providing highly accurate zero-day phishing indicators to complement our data.</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-slate-900">Tranco Top 1 Million</h4>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full">Benign Baseline</span>
                  </div>
                  <p className="text-sm text-slate-600">Aggregated list of the world's most popular legitimate domains, crucial for training the model to minimize false positives against safe traffic.</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-slate-900">URLhaus Database</h4>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-rose-100 text-rose-700 rounded-full">Malware Ext.</span>
                  </div>
                  <p className="text-sm text-slate-600">Targeted feed of URLs known for malware distribution, expanding the model's detection capabilities beyond traditional credential theft.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Feature Extraction Architecture</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border border-slate-200 p-5 rounded-lg bg-slate-50">
                  <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    Lexical
                  </h4>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside marker:text-slate-400">
                    <li>URL Length Anomalies</li>
                    <li>Special Character Entropy</li>
                    <li>Subdomain Complexity</li>
                    <li>Brand Name Spoofing</li>
                  </ul>
                </div>
                <div className="border border-slate-200 p-5 rounded-lg bg-slate-50">
                  <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    Network
                  </h4>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside marker:text-slate-400">
                    <li>DNS Record History</li>
                    <li>IPv4/IPv6 Reputation</li>
                    <li>SSL Certificate Validity</li>
                    <li>Registrar anomalies</li>
                  </ul>
                </div>
                <div className="border border-slate-200 p-5 rounded-lg bg-slate-50">
                  <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Visual
                  </h4>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside marker:text-slate-400">
                    <li>DOM Similarity Search</li>
                    <li>Favicon Hash Matching</li>
                    <li>Login Form Detection</li>
                    <li>Brand Logo Recognition</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'retraining' && (
            <div className="animate-in fade-in duration-300">
                <div className="flex flex-col items-center justify-center p-10 text-center relative">
                {isRetraining ? (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-xl border border-phishguard-200">
                    <div className="w-16 h-16 border-4 border-phishguard-200 border-t-phishguard-600 rounded-full animate-spin mb-4"></div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 animate-pulse">Training Models in Background...</h3>
                    <p className="text-sm text-slate-600 max-w-md">The ML pipeline is currently ingesting OpenPhish and Tranco datasets. Operations and active scanning will continue without interruption.</p>
                  </div>
                ) : null}
                <div className="w-16 h-16 bg-phishguard-100 text-phishguard-600 rounded-full flex items-center justify-center mb-6">
                  <RefreshCw className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Automated Retraining Pipeline</h3>
                <p className="text-slate-600 max-w-lg mb-6">
                  The model automatically schedules retraining every 24 hours to incorporate the latest threat vectors discovered across our global network of sensors.
                </p>
                <div className="flex gap-4 mb-8">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-left">
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Last Retrained</p>
                    <p className="text-slate-900 font-semibold">Today, 03:00 AM UTC</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-left">
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Next Scheduled</p>
                    <p className="text-slate-900 font-semibold">Tomorrow, 03:00 AM UTC</p>
                  </div>
                </div>
                <button 
                  onClick={async () => {
                    setIsRetraining(true);
                    try {
                      await fetch('http://localhost:8000/api/retrain', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ samples: 150 })
                      });
                      setTimeout(() => setIsRetraining(false), 3000); // Mock finish UI for demo purposes
                    } catch (e) {
                      console.error(e);
                      setIsRetraining(false);
                    }
                  }}
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Trigger Manual Retrain Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
