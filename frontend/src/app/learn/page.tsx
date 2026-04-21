import Link from 'next/link';
import { Shield, BookOpen, ExternalLink, ArrowRight, ShieldAlert, MailWarning, Link as LinkIcon, AlertTriangle } from 'lucide-react';

export default function LearnPage() {
  const articles = [
    {
      title: "Understanding Phishing Attacks",
      category: "Basics",
      icon: ShieldAlert,
      color: "var(--color-primary)",
      description: "Learn how phishing works and the common threats targeting modern enterprises and individuals today."
    },
    {
      title: "How to Spot a Phishing Email",
      category: "Email Security",
      icon: MailWarning,
      color: "var(--color-suspicious)",
      description: "Discover the key indicators to look for, such as urgent language, generic greetings, and spoofed sender addresses."
    },
    {
      title: "Checking Links Before You Click",
      category: "Best Practices",
      icon: LinkIcon,
      color: "var(--color-safe)",
      description: "Practical steps to verify URLs, including hovering over links, checking for HTTPS, and using PhishGuard."
    },
    {
      title: "Common Phishing Techniques",
      category: "Advanced",
      icon: AlertTriangle,
      color: "var(--color-malicious)",
      description: "A deep dive into advanced methods like spear phishing, whaling, domain spoofing, and homograph attacks."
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
          <Link href="/learn" className="text-sm font-medium text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Learn</Link>
          <Link href="/extension" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-lg hover:bg-neutral-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]">Extension</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-16 flex flex-col items-center">
        <div className="w-full text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[var(--color-safe)]/30 bg-[var(--color-safe)]/10 text-[var(--color-safe)] text-xs font-bold tracking-widest uppercase">
            <BookOpen className="w-4 h-4" /> Security Education
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Active Threat Intelligence
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Level up your security awareness and learn how to identify sophisticated social engineering techniques before they compromise your data.
          </p>
        </div>

        <div className="w-full grid md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          {articles.map((article, index) => {
            const Icon = article.icon;
            return (
              <div key={index} className="glass-panel p-8 rounded-3xl flex flex-col relative overflow-hidden group hover:border-white/20 transition-all cursor-pointer">
                <div 
                  className="absolute top-0 right-0 w-32 h-32 blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: article.color }}
                ></div>
                
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10" style={{ color: article.color }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-1 text-white/40">{article.category}</div>
                    <h2 className="text-xl font-bold text-white group-hover:text-white/90 transition-colors">{article.title}</h2>
                  </div>
                </div>
                
                <p className="text-white/60 leading-relaxed mb-8 flex-1 relative z-10">
                  {article.description}
                </p>
                
                <div className="flex items-center justify-between text-sm font-semibold relative z-10">
                  <span className="text-white/40">5 min read</span>
                  <span className="flex items-center gap-1 group-hover:gap-2 transition-all opacity-0 group-hover:opacity-100" style={{ color: article.color }}>
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 glass-panel w-full p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 animate-in fade-in">
           <div>
             <h3 className="text-xl font-bold text-white mb-2">Want continuous protection?</h3>
             <p className="text-white/60">Apply what you've learned instantly with our real-time browser extension that catches threats automatically.</p>
           </div>
           <Link href="/extension" className="whitespace-nowrap flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-neutral-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
             Get PhishGuard Extension <ExternalLink className="w-4 h-4" />
           </Link>
        </div>
      </main>
      
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-emerald-600/5 rounded-full blur-[120px] transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
}
