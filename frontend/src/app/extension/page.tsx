import Link from 'next/link';
import { Shield, Puzzle, Download, CheckCircle2, Globe, Zap, Lock } from 'lucide-react';

export default function ExtensionPage() {
  const features = [
    {
      title: "One-Click Analysis",
      description: "Instantly scan any suspicious link without leaving your current tab.",
      icon: Zap,
      color: "var(--color-primary)"
    },
    {
      title: "Zero-Knowledge Architecture",
      description: "Analyzed URLs are never logged or tied to your identity. Full privacy.",
      icon: Lock,
      color: "var(--color-safe)"
    },
    {
      title: "Cross-Platform Sync",
      description: "Works seamlessly across Chrome, Edge, Safari, and Firefox.",
      icon: Globe,
      color: "var(--color-suspicious)"
    }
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
          <Link href="/model-info" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Model Info</Link>
          <Link href="/learn" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Learn</Link>
          <Link href="/extension" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-lg hover:bg-neutral-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]">Extension</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-16 flex flex-col items-center text-center">
        <div className="w-full text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[var(--color-suspicious)]/30 bg-[var(--color-suspicious)]/10 text-[var(--color-suspicious)] text-xs font-bold tracking-widest uppercase">
            <Puzzle className="w-4 h-4" /> Browser Add-on
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Real-Time Guardian
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Get proactive protection as you browse. The PhishGuard browser extension intercepts and analyzes malicious links locally before they can load.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          <button className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-black hover:bg-neutral-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95">
            <Download className="w-6 h-6" /> Add to Chrome
          </button>
          <button className="flex items-center gap-3 bg-[#FF7139] text-white px-8 py-4 rounded-2xl font-black hover:bg-[#FF7139]/80 transition-all shadow-[0_0_30px_rgba(255,113,57,0.3)] hover:scale-105 active:scale-95">
            <Download className="w-6 h-6" /> Add to Firefox
          </button>
          <button className="flex items-center gap-3 bg-[#0078D7] text-white px-8 py-4 rounded-2xl font-black hover:bg-[#0078D7]/80 transition-all shadow-[0_0_30px_rgba(0,120,215,0.3)] hover:scale-105 active:scale-95">
            <Download className="w-6 h-6" /> Add to Edge
          </button>
        </div>

        <div className="w-full grid md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group">
                <div 
                  className="absolute top-0 w-full h-1"
                  style={{ backgroundColor: feature.color }}
                ></div>
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 blur-[50px] opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ backgroundColor: feature.color }}
                ></div>
                
                <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 relative z-10" style={{ color: feature.color }}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{feature.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed relative z-10">{feature.description}</p>
              </div>
            );
          })}
        </div>

      </main>
      
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-amber-600/5 rounded-full blur-[120px] transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
}
