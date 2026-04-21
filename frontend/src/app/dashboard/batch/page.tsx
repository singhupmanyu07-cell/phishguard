"use client";
import Link from 'next/link';
import { useState } from 'react';
import { Shield, LayoutDashboard, Activity, Target, ShieldAlert, Upload, Search, FileText, CheckCircle2 } from 'lucide-react';

export default function BatchAnalysisPage() {
  const [text, setText] = useState('');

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
          <Link href="/dashboard/history" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
            <Activity className="w-5 h-5" /> Scan History
          </Link>
          <Link href="/dashboard/batch" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-bold">
            <Target className="w-5 h-5" /> Batch Analysis
          </Link>
          <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-white/40 uppercase tracking-wider px-4">Configuration</div>
          <Link href="/dashboard/alerts" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
            <ShieldAlert className="w-5 h-5" /> Alerts & Reports
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-8 relative z-10 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          <div>
            <h1 className="text-3xl font-black mb-1">Batch URL Analysis</h1>
            <p className="text-white/50">Analyze high volumes of URLs instantly. Up to 1,000 URLs per batch.</p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-[var(--color-primary)]/20">
            <div className="mb-6 flex justify-between items-center">
               <h2 className="text-lg font-bold">Import Targets</h2>
               <div className="flex gap-2 text-sm text-white/40 font-mono">
                 <span className="bg-white/5 px-2 py-1 rounded">Limit: 1,000</span>
               </div>
            </div>

            <div className="space-y-6">
               <div className="border-2 border-dashed border-white/10 hover:border-[var(--color-primary)]/50 transition-colors rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer bg-white/5 group">
                 <div className="p-4 rounded-full bg-white/5 text-white/40 group-hover:text-[var(--color-primary)] group-hover:bg-[var(--color-primary)]/10 transition-colors mb-4">
                   <Upload className="w-8 h-8" />
                 </div>
                 <h3 className="font-bold mb-1 group-hover:text-[var(--color-primary)] transition-colors">Upload File</h3>
                 <p className="text-sm text-white/40 max-w-sm">Drag and drop your .txt or .csv list of URLs here, or click to browse files.</p>
               </div>

               <div className="flex items-center gap-4 text-white/30 text-xs font-bold uppercase tracking-widest my-8">
                 <div className="h-px bg-white/10 flex-1"></div>
                 OR PASTE MANUALLY
                 <div className="h-px bg-white/10 flex-1"></div>
               </div>

               <div>
                 <textarea 
                   value={text}
                   onChange={(e) => setText(e.target.value)}
                   className="w-full h-48 bg-black/40 border border-white/10 rounded-2xl p-4 text-sm font-mono text-white/80 placeholder:text-white/20 outline-none focus:border-[var(--color-primary)]/50 focus:ring-1 focus:ring-[var(--color-primary)]/50 transition-all resize-y"
                   placeholder="https://example.com&#10;http://suspicious-site.net/login&#10;amaz0n-security.com"
                 ></textarea>
               </div>

               <div className="flex justify-end pt-4">
                 <button 
                  disabled={!text && true} // In real app, check file too
                  className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-[var(--color-primary)]/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                 >
                   <Search className="w-5 h-5" /> Start Batch Scan
                 </button>
               </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="glass-panel p-6 rounded-3xl">
              <h3 className="font-bold flex items-center gap-2 mb-4">
                 <FileText className="w-5 h-5 text-[var(--color-primary)]" /> Export Options
              </h3>
              <p className="text-sm text-white/60 leading-relaxed mb-6">Results from batch analyses are automatically saved. You can export detailed JSON reports or streamlined CSV summaries.</p>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/10">
                  <input type="checkbox" className="w-4 h-4 rounded bg-black/50 border-white/20 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" defaultChecked />
                  <span className="text-sm font-medium text-white/80">Include visual analysis data</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/10">
                  <input type="checkbox" className="w-4 h-4 rounded bg-black/50 border-white/20 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" defaultChecked />
                  <span className="text-sm font-medium text-white/80">Include SHAP feature importance</span>
                </label>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-3xl border border-[var(--color-safe)]/20 bg-[var(--color-safe)]/5 flex flex-col justify-center items-center text-center">
              <CheckCircle2 className="w-8 h-8 text-[var(--color-safe)] mb-4" />
              <h3 className="font-bold text-white mb-2">Previous Batch Completed</h3>
              <p className="text-sm text-white/60 mb-6">Analyzed 452 URLs in 12.4s. 14 threats detected.</p>
              <button className="text-sm font-bold text-[var(--color-safe)] hover:underline">Download Results.csv</button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
