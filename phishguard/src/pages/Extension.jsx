import { ShieldCheck, Chrome, Monitor, Download, Zap, GlobeLock } from 'lucide-react';

export default function Extension() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="bg-phishguard-950 rounded-3xl overflow-hidden relative shadow-xl text-white mb-16">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h40v40H0V0zm1 1h38v38H1V1z\' fill=\'%23ffffff\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')] opacity-50"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-phishguard-600 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        
        <div className="relative px-8 py-20 text-center max-w-3xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phishguard-800/50 border border-phishguard-700/50 text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="flex w-2 h-2 rounded-full bg-emerald-400"></span>
            Now supporting all chromium browsers
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            Real-time protection directly in your browser.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            The PhishGuard extension automatically intercepts known threats and analyzes suspicious domains proactively before they can load on your device.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3.5 bg-phishguard-600 hover:bg-phishguard-500 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 w-full sm:w-auto">
              <Chrome className="w-5 h-5" />
              Add to Chrome (Free)
            </button>
            <button className="flex items-center gap-2 px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 transition-all duration-200 w-full sm:w-auto">
              <Download className="w-5 h-5" />
              Download for Others
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Zap className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Real-time Interception</h3>
          <p className="text-slate-600 leading-relaxed">Blocks malicious requests at the network level instantly using our dynamic threat-intelligence feed.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <ShieldCheck className="w-16 h-16 text-phishguard-50 opacity-50" />
          </div>
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10">
            <GlobeLock className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Zero-day Analysis</h3>
          <p className="text-slate-600 leading-relaxed relative z-10">Leverages trained ML models locally to catch newly registered domains and subtle typo-squatting attempts.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Monitor className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Cross-Platform</h3>
          <p className="text-slate-600 leading-relaxed">Available on Chrome, Edge, Brave, and Firefox. One account secures all your desktop browsing sessions seamlessly.</p>
        </div>
      </div>
    </div>
  );
}
