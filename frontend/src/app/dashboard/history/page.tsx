"use client";
import Link from 'next/link';
import { Shield, LayoutDashboard, Activity, Target, ShieldAlert, Search, Filter, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ScanHistoryPage() {
  const history = [
    { id: "SCN-9981", url: "login-microsoft-auth2.com", status: "DANGEROUS", riskScore: 98, user: "admin@phishguard.io", date: "2023-11-20 09:42:11" },
    { id: "SCN-9980", url: "google.com", status: "SAFE", riskScore: 2, user: "admin@phishguard.io", date: "2023-11-20 09:35:04" },
    { id: "SCN-9979", url: "amaz0n-security-update.net", status: "DANGEROUS", riskScore: 95, user: "analyst1@phishguard.io", date: "2023-11-20 09:12:44" },
    { id: "SCN-9978", url: "github.com/phishguard", status: "SAFE", riskScore: 1, user: "admin@phishguard.io", date: "2023-11-20 08:45:12" },
    { id: "SCN-9977", url: "paypal-resolution-center.org", status: "DANGEROUS", riskScore: 92, user: "analyst2@phishguard.io", date: "2023-11-20 08:30:00" },
    { id: "SCN-9976", url: "netflix.com", status: "SAFE", riskScore: 4, user: "admin@phishguard.io", date: "2023-11-20 08:15:33" },
    { id: "SCN-9975", url: "secure-netflix-billing.info", status: "SUSPICIOUS", riskScore: 89, user: "analyst1@phishguard.io", date: "2023-11-20 08:10:21" },
  ];

  return (
    <div className="min-h-screen flex text-white relative">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-primary)]/5 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3"></div>
      </div>

      <aside className="w-64 glass-panel border-r border-white/10 hidden md:flex flex-col relative z-10 rounded-none h-screen sticky top-0">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-[var(--color-primary)]/20 p-2 rounded-xl">
              <Shield className="w-6 h-6 text-[var(--color-primary)]" />
            </div>
            <span className="text-xl font-bold tracking-tight">SecOps</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/dashboard/history" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-bold">
            <Activity className="w-5 h-5" /> Scan History
          </Link>
          <Link href="/dashboard/batch" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
            <Target className="w-5 h-5" /> Batch Analysis
          </Link>
          <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-white/40 uppercase tracking-wider px-4">Configuration</div>
          <Link href="/dashboard/alerts" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
            <ShieldAlert className="w-5 h-5" /> Alerts & Reports
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-8 relative z-10 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-black mb-1">Scan History & Audit Log</h1>
              <p className="text-white/50">Comprehensive record of all URL analyses.</p>
            </div>
            <button className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
              <Download className="w-4 h-4" /> Export History (CSV)
            </button>
          </div>

          <div className="glass-panel p-6 rounded-3xl flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex items-center bg-black/40 border border-white/10 rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-white/40 mr-3" />
              <input type="text" placeholder="Search by URL, ID, or User..." className="bg-transparent border-none text-sm w-full outline-none focus:ring-0 text-white/90 placeholder:text-white/30" />
            </div>
            <button className="flex items-center gap-2 bg-black/40 border border-white/10 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-white/5 transition-colors">
              <Filter className="w-4 h-4" /> Filters
            </button>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="py-4 px-6 text-xs font-bold text-white/50 uppercase tracking-wider">Scan ID</th>
                    <th className="py-4 px-6 text-xs font-bold text-white/50 uppercase tracking-wider">Date & Time</th>
                    <th className="py-4 px-6 text-xs font-bold text-white/50 uppercase tracking-wider">Target URL</th>
                    <th className="py-4 px-6 text-xs font-bold text-white/50 uppercase tracking-wider">Status</th>
                    <th className="py-4 px-6 text-xs font-bold text-white/50 uppercase tracking-wider">Risk Score</th>
                    <th className="py-4 px-6 text-xs font-bold text-white/50 uppercase tracking-wider">User</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
                      <td className="py-4 px-6 text-sm font-mono text-white/60 group-hover:text-white transition-colors">{item.id}</td>
                      <td className="py-4 px-6 text-sm text-white/60">{item.date}</td>
                      <td className="py-4 px-6 text-sm font-mono text-white/90 max-w-[250px] truncate" title={item.url}>{item.url}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold tracking-widest ${
                          item.status === 'SAFE' ? 'bg-[var(--color-safe)]/10 text-[var(--color-safe)] border border-[var(--color-safe)]/20' :
                          item.status === 'DANGEROUS' ? 'bg-[var(--color-malicious)]/10 text-[var(--color-malicious)] border border-[var(--color-malicious)]/20' :
                          'bg-[var(--color-suspicious)]/10 text-[var(--color-suspicious)] border border-[var(--color-suspicious)]/20'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`font-black ${
                          item.riskScore < 20 ? 'text-[var(--color-safe)]' :
                          item.riskScore > 80 ? 'text-[var(--color-malicious)]' : 'text-[var(--color-suspicious)]'
                        }`}>
                          {item.riskScore}/100
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-white/60">{item.user}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 border-t border-white/10 flex items-center justify-between text-sm text-white/50">
              <span>Showing 1 to 7 of 142,853 entries</span>
              <div className="flex gap-2">
                <button className="p-2 glass-panel rounded-lg hover:bg-white/10 disabled:opacity-50" disabled><ChevronLeft className="w-4 h-4" /></button>
                <button className="p-2 glass-panel rounded-lg hover:bg-white/10"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
