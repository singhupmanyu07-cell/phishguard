"use client";
import Link from 'next/link';
import { useState } from 'react';
import { Shield, LayoutDashboard, Activity, Target, ShieldAlert, Bell, FileText, Download, Mail, MessageSquare, Clock } from 'lucide-react';

export default function AlertsPage() {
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
          <Link href="/dashboard/batch" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all font-medium">
            <Target className="w-5 h-5" /> Batch Analysis
          </Link>
          <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-white/40 uppercase tracking-wider px-4">Configuration</div>
          <Link href="/dashboard/alerts" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-bold">
            <ShieldAlert className="w-5 h-5" /> Alerts & Reports
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-8 relative z-10 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          <div>
            <h1 className="text-3xl font-black mb-1">Alerts & Reporting</h1>
            <p className="text-white/50">Manage notification thresholds and generate scheduled reports.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Notification Config */}
            <div className="glass-panel p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
                <div className="p-2 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                  <Bell className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold">Notification Targets</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-black/30 border border-white/5 hover:border-[var(--color-primary)]/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-white/40" />
                    <div>
                      <h3 className="font-bold text-sm text-white/90">Email Alerts</h3>
                      <p className="text-xs text-white/40">Critical threats (Score &gt; 90)</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-primary)] shadow-[0_0_10px_rgba(124,58,237,0.3)_inset]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-black/30 border border-white/5 hover:border-[var(--color-primary)]/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <MessageSquare className="w-5 h-5 text-white/40" />
                    <div>
                      <h3 className="font-bold text-sm text-white/90">Slack Webhook</h3>
                      <p className="text-xs text-white/40">All blocked requests</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-primary)] shadow-[0_0_10px_rgba(124,58,237,0.3)_inset]"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-2xl bg-black/30 border border-white/5 hover:border-[var(--color-primary)]/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-white/40" />
                    <div>
                      <h3 className="font-bold text-sm text-white/90">Weekly Summary</h3>
                      <p className="text-xs text-white/40">Sent Mondays at 08:00 UTC</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--color-primary)]"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Report Generator */}
            <div className="glass-panel p-8 rounded-3xl flex flex-col">
              <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
                <div className="p-2 rounded-lg bg-[var(--color-safe)]/10 text-[var(--color-safe)]">
                  <FileText className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold">Report Generator</h2>
              </div>
              
              <div className="space-y-6 flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-widest">Start Date</label>
                    <input type="date" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90 outline-none focus:border-[var(--color-primary)]/50 transition-colors" defaultValue="2023-11-01" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-widest">End Date</label>
                    <input type="date" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90 outline-none focus:border-[var(--color-primary)]/50 transition-colors" defaultValue="2023-11-20" />
                  </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-widest">Report Type</label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90 outline-none focus:border-[var(--color-primary)]/50 transition-colors appearance-none">
                      <option>Executive Summary (High-Level)</option>
                      <option>Technical Audit (Detailed Logs)</option>
                      <option>Compliance Report (Data Handling)</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-widest">Format</label>
                    <div className="flex gap-4">
                      <label className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 text-[var(--color-primary)] font-bold cursor-pointer transition-colors">
                        <input type="radio" name="format" className="hidden" defaultChecked />
                        PDF Document
                      </label>
                      <label className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 text-white/80 font-bold cursor-pointer transition-colors">
                        <input type="radio" name="format" className="hidden" />
                        CSV Data
                      </label>
                    </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button className="bg-[var(--color-safe)] text-black px-6 py-3 rounded-xl font-black flex items-center gap-2 hover:bg-[var(--color-safe)]/80 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                  <Download className="w-5 h-5" /> Generate Report
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
