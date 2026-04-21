"use client";
import Link from 'next/link';
import { useState } from 'react';
import { Shield, BrainCircuit, Activity, Database, Crosshair, Zap, CheckCircle2, AlertTriangle, Clock, Eye, Globe } from 'lucide-react';

export default function ModelInfoPage() {
  const [activeTab, setActiveTab] = useState('training');

  const tabs = [
    { id: 'training', label: 'Training Data', icon: Database },
    { id: 'methodology', label: 'Methodology', icon: BrainCircuit },
    { id: 'performance', label: 'Performance', icon: Activity },
    { id: 'features', label: 'Features', icon: Crosshair },
    { id: 'retraining', label: 'Retraining', icon: Zap },
  ];

  return (
    <div className="min-h-screen">
      <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-[var(--color-primary)]/20 p-2 rounded-xl border border-[var(--color-primary)]/30 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.5)] transition-all">
            <Shield className="w-6 h-6 text-[var(--color-primary)]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">PhishGuard</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Scanner</Link>
          <Link href="/model-info" className="text-sm font-medium text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Model Info</Link>
          <Link href="/learn" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Learn</Link>
          <Link href="/extension" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-lg hover:bg-neutral-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]">Extension</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-16 flex flex-col items-center">
        
        <div className="w-full text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold tracking-widest uppercase">
            <BrainCircuit className="w-4 h-4" /> AI Architecture
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Platform Capabilities & Metrics
          </h1>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          <div className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="mb-4 p-3 rounded-full bg-[var(--color-safe)]/10 text-[var(--color-safe)]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-white mb-2">98.7%</div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider">Accuracy</div>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="mb-4 p-3 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <Crosshair className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-white mb-2">99.1%</div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider">Recall</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="mb-4 p-3 rounded-full bg-[var(--color-warning)]/10 text-amber-500">
              <AlertTriangle className="w-6 h-6 text-amber-500" />
            </div>
            <div className="text-3xl font-black text-white mb-2">1.2%</div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider">False Positive Rate</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="mb-4 p-3 rounded-full bg-[var(--color-safe)]/10 text-[var(--color-safe)]">
              <Clock className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-white mb-2">&lt;50ms</div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider">Response Time</div>
          </div>
        </div>

        <div className="w-full flex justify-center mb-8 border-b border-white/10 overflow-x-auto">
          <div className="flex gap-2 p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-t-xl transition-all ${
                    isActive 
                      ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]' 
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full max-w-4xl glass-panel p-8 md:p-12 rounded-3xl min-h-[400px] animate-in fade-in">
          {activeTab === 'training' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Database className="w-6 h-6 text-[var(--color-primary)]" />
                  Training Datasets
                </h2>
                <p className="text-white/70 leading-relaxed mb-6">
                  Our models are trained on diverse, high-volume datasets to ensure comprehensive threat coverage across various vectors.
                </p>
                
                <div className="grid gap-6">
                  <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                    <h3 className="text-lg font-bold text-[var(--color-safe)] mb-2">PhishTank Integration</h3>
                    <p className="text-white/60 text-sm mb-4">Utilizing the comprehensive database of known malicious URLs.</p>
                    <div className="flex flex-wrap gap-4 text-xs font-mono">
                      <span className="bg-white/5 px-3 py-1 rounded text-white/80">Volume: ~500,000+ URLs</span>
                      <span className="bg-white/5 px-3 py-1 rounded text-white/80">Type: Malicious/Benign balanced</span>
                      <span className="bg-white/5 px-3 py-1 rounded text-white/80">Update Frequency: Daily</span>
                    </div>
                  </div>
                  
                  <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                    <h3 className="text-lg font-bold text-cyan-400 mb-2">OpenPhish Feed</h3>
                    <p className="text-white/60 text-sm mb-4">Real-time intelligence feed for zero-day phishing campaigns.</p>
                    <div className="flex flex-wrap gap-4 text-xs font-mono">
                      <span className="bg-white/5 px-3 py-1 rounded text-white/80">Feed Type: Streaming</span>
                      <span className="bg-white/5 px-3 py-1 rounded text-white/80">Focus: Targeted campaigns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'methodology' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <BrainCircuit className="w-6 h-6 text-[var(--color-primary)]" />
                  Triple-Engine Methodology
                </h2>
                <p className="text-white/70 leading-relaxed mb-8">
                  PhishGuard employs a unique ensemble approach, leveraging specific architectures for specialized analysis tasks to achieve unparalleled accuracy.
                </p>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="bg-black/30 p-6 rounded-xl border border-indigo-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 w-full h-1 bg-indigo-500"></div>
                    <div className="mb-4 text-indigo-400"><Database className="w-8 h-8" /></div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">Lexical Analysis</h3>
                    <div className="text-xs font-bold text-indigo-500/70 mb-3 uppercase tracking-wider">XGBoost Engine</div>
                    <p className="text-white/60 text-sm">Extracts structural features from URLs, analyzing entropy, length, embedded brands, and obfuscation techniques.</p>
                  </div>

                  <div className="bg-black/30 p-6 rounded-xl border border-purple-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 w-full h-1 bg-purple-500"></div>
                    <div className="mb-4 text-purple-400"><Eye className="w-8 h-8" /></div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">Visual Analysis</h3>
                    <div className="text-xs font-bold text-purple-500/70 mb-3 uppercase tracking-wider">CNN Architecture</div>
                    <p className="text-white/60 text-sm">Analyzes rendered page DOM structures and visual elements to detect brand spoofing and deceptive layouts.</p>
                  </div>

                  <div className="bg-black/30 p-6 rounded-xl border border-cyan-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 w-full h-1 bg-cyan-500"></div>
                    <div className="mb-4 text-cyan-400"><Globe className="w-8 h-8" /></div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Network Assessment</h3>
                    <div className="text-xs font-bold text-cyan-500/70 mb-3 uppercase tracking-wider">Random Forest</div>
                    <p className="text-white/60 text-sm">Evaluates hosting infrastructure, SSL certificate age/issuer, ASN reputation, and WHOIS registration age.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'performance' || activeTab === 'features' || activeTab === 'retraining') && (
            <div className="flex flex-col items-center gap-6 py-12 text-center animate-in fade-in">
               <div className="p-6 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                 <Activity className="w-12 h-12" />
               </div>
               <h3 className="text-2xl font-bold text-white">Details Available in Enterprise Tier</h3>
               <p className="text-white/60 max-w-md">Comprehensive information regarding {activeTab} is available in the detailed enterprise intelligence report.</p>
            </div>
          )}

        </div>
      </main>
      
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </div>
    </div>
  );
}
