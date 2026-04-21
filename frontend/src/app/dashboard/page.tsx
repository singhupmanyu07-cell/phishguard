"use client";
import Link from 'next/link';
import { Shield, LayoutDashboard, Search, Activity, Users, Target, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { label: "Total Scans (30d)", value: "142,853", icon: Activity, color: "var(--color-primary)" },
    { label: "Threats Blocked", value: "12,409", icon: ShieldAlert, color: "var(--color-malicious)" },
    { label: "Protected Users", value: "8,942", icon: Users, color: "var(--color-safe)" },
    { label: "Detection Rate", value: "99.2%", icon: Target, color: "var(--color-suspicious)" },
  ];

  const threats = [
    { url: "login-microsoft-auth2.com", type: "Credential Phishing", risk: 98, time: "2 min ago" },
    { url: "amaz0n-security-update.net", type: "Brand Impersonation", risk: 95, time: "15 min ago" },
    { url: "paypal-resolution-center.org", type: "Credential Phishing", risk: 92, time: "1 hour ago" },
    { url: "secure-netflix-billing.info", type: "Financial Fraud", risk: 89, time: "3 hours ago" },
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
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-bold">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/dashboard/history" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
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
              <h1 className="text-3xl font-black mb-1">Security Overview</h1>
              <p className="text-white/50">Real-time threat intelligence and platform metrics.</p>
            </div>
            <div className="w-full md:w-96 glass-panel flex flex-col md:flex-row items-center p-1 rounded-2xl">
              <div className="pl-3 text-white/40">
                <Search className="w-5 h-5" />
              </div>
              <input type="text" placeholder="Quick Search URL..." className="flex-1 bg-transparent px-3 py-2 outline-none border-none text-sm w-full" />
              <button className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-xl text-sm font-bold w-full md:w-auto mt-2 md:mt-0">Scan</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="glass-panel p-6 rounded-3xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 blur-[40px] opacity-20" style={{ backgroundColor: stat.color }}></div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10" style={{ color: stat.color }}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-white/50 uppercase tracking-widest">{stat.label}</div>
                  </div>
                  <div className="text-3xl font-black text-white">{stat.value}</div>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-panel p-6 rounded-3xl flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-[var(--color-malicious)]" /> Recent Threats
                </h2>
                <Link href="/dashboard/history" className="text-xs font-bold text-[var(--color-primary)] hover:underline">View All</Link>
              </div>
              <div className="space-y-4 flex-1">
                {threats.map((threat, i) => (
                  <div key={i} className="flex justify-between items-center bg-black/40 p-4 rounded-2xl border border-white/5 hover:border-[var(--color-malicious)]/30 transition-colors cursor-pointer group">
                    <div className="flex flex-col">
                      <span className="font-mono text-sm text-white/90 group-hover:text-[var(--color-malicious)] transition-colors line-clamp-1">{threat.url}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 text-white/60">{threat.type}</span>
                            <span className="text-[10px] text-white/40">{threat.time}</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-xs text-white/40 mb-1">Risk Score</span>
                          <span className="font-black text-[var(--color-malicious)]">{threat.risk}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
    
                <div className="grid gap-8">
                  <div className="glass-panel p-6 rounded-3xl flex flex-col justify-center items-center text-center min-h-[200px] border border-[var(--color-safe)]/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[var(--color-safe)]/5"></div>
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-[var(--color-safe)]/20 flex items-center justify-center mb-4 text-[var(--color-safe)]">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-bold mb-2 text-white">System Status Normal</h3>
                      <p className="text-sm text-white/60">All detection engines are online and routing traffic securely.</p>
                    </div>
                  </div>
    
                  <div className="glass-panel p-6 rounded-3xl flex flex-col justify-center">
                    <h3 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-4">Most Common Threats (7d)</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-white/80">Credential Phishing</span>
                          <span className="text-white/50">45%</span>
                        </div>
                        <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                          <div className="h-full bg-[var(--color-malicious)] rounded-full" style={{ width: '45%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-white/80">Brand Impersonation</span>
                          <span className="text-white/50">32%</span>
                        </div>
                        <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                          <div className="h-full bg-[var(--color-suspicious)] rounded-full" style={{ width: '32%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-white/80">Malware Delivery</span>
                          <span className="text-white/50">18%</span>
                        </div>
                        <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: '18%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      );
    }
