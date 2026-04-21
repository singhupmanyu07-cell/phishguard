"use client";
import { useState, FormEvent } from 'react';
import { Shield, Search, Activity, Globe, Eye, ShieldAlert, ShieldCheck, Zap } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import Link from 'next/link';

export default function Home() {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!url) return;
    setIsScanning(true);
    setResult(null);
    try {
      const response = await fetch('http://localhost:8000/api/scan/ml', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        url,
        riskScore: 85,
        status: 'High Risk',
        networkPoints: 40,
        visualPoints: 30,
        lexicalPoints: 15,
        details: ['Connection failed. Showing mock analysis for safety.']
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleQuickDemo = (demoUrl: string) => {
    setUrl(demoUrl);
  };

  const radarData = result ? [
    { subject: 'Network', score: result.networkPoints, fullMark: 45 },
    { subject: 'Content', score: result.visualPoints, fullMark: 35 },
    { subject: 'Lexical', score: result.lexicalPoints, fullMark: 20 },
  ] : [];

  return (
    <div className="min-h-screen">
      <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[var(--color-primary)]/20 p-2 rounded-xl border border-[var(--color-primary)]/30 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
            <Shield className="w-6 h-6 text-[var(--color-primary)]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">PhishGuard</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Scanner</Link>
          <Link href="/model-info" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Model Info</Link>
          <Link href="/learn" className="text-sm font-medium text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Learn</Link>
          <Link href="/extension" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-lg hover:bg-neutral-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]">Extension</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-16 flex flex-col items-center">
        
        <div className="w-full max-w-3xl flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold tracking-widest uppercase">
            <Zap className="w-3 h-3" /> Live Detection Engine
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-center mb-10 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            INITIATE URL SCAN
          </h1>

          <div className="w-full relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-safe)] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <form onSubmit={handleScan} className="relative glass-panel rounded-2xl p-2 flex items-center">
              <div className="pl-4 pr-2 text-white/40">
                <Globe className="w-6 h-6" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter URL to analyze..."
                className="flex-1 bg-transparent border-none text-white px-3 py-4 text-lg focus:ring-0 outline-none placeholder:text-white/30"
                disabled={isScanning}
              />
              <button
                type="submit"
                disabled={isScanning || !url}
                className={`ml-2 px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all ${
                  isScanning || !url
                    ? 'bg-neutral-800 text-white/30'
                    : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/80 text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]'
                }`}
              >
                {isScanning ? (
                  <><Activity className="w-5 h-5 animate-spin" /> Analyzing</>
                ) : (
                  <><Search className="w-5 h-5" /> Analyze</>
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
            <span className="text-sm text-white/40 font-medium">Quick Demo:</span>
            <button type="button" onClick={() => handleQuickDemo('https://google.com')} className="glass-panel px-4 py-1.5 rounded-full text-xs font-semibold text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-safe)]" /> Google
            </button>
            <button type="button" onClick={() => handleQuickDemo('https://amazon-security-update-023.com')} className="glass-panel px-4 py-1.5 rounded-full text-xs font-semibold text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[var(--color-malicious)]" /> Amazon Phishing
            </button>
          </div>
        </div>

        {result && (
          <div className="w-full mt-24 animate-in fade-in slide-in-from-bottom-12 duration-1000 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[var(--color-primary)]/5 blur-[120px] rounded-[100%] pointer-events-none z-0"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="col-span-1 lg:col-span-4 glass-panel rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className={`absolute top-0 w-full h-1.5 ${
                  result.status.toLowerCase().includes('safe') ? 'bg-[var(--color-safe)] shadow-[0_0_20px_var(--color-safe)]' : 
                  result.status.toLowerCase().includes('suspicious') ? 'bg-[var(--color-suspicious)] shadow-[0_0_20px_var(--color-suspicious)]' : 
                  'bg-[var(--color-malicious)] shadow-[0_0_20px_var(--color-malicious)]'
                }`}></div>
                
                <h2 className="text-sm font-bold tracking-widest text-white/50 uppercase mb-6">Overall Safety Score</h2>
                
                <div className="relative mb-8 group">
                  <div className={`absolute -inset-4 blur-2xl opacity-40 rounded-full transition-all duration-1000 group-hover:opacity-70 ${
                    result.status.toLowerCase().includes('safe') ? 'bg-[var(--color-safe)]' : 
                    result.status.toLowerCase().includes('suspicious') ? 'bg-[var(--color-suspicious)]' : 
                    'bg-[var(--color-malicious)]'
                  }`}></div>
                  <div className="relative text-8xl font-black text-white drop-shadow-2xl">
                    {result.riskScore}<span className="text-3xl text-white/30 font-bold">/100</span>
                  </div>
                </div>

                <div className={`px-6 py-2 rounded-full font-black tracking-widest text-sm border shadow-lg ${
                  result.status.toLowerCase().includes('safe') ? 'bg-[var(--color-safe)]/10 border-[var(--color-safe)]/30 text-[var(--color-safe)] shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 
                  result.status.toLowerCase().includes('suspicious') ? 'bg-[var(--color-suspicious)]/10 border-[var(--color-suspicious)]/30 text-[var(--color-suspicious)] shadow-[0_0_20px_rgba(245,158,11,0.2)]' : 
                  'bg-[var(--color-malicious)]/10 border-[var(--color-malicious)]/30 text-[var(--color-malicious)] shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                }`}>
                  {result.status}
                </div>
              </div>

              <div className="col-span-1 lg:col-span-4 glass-panel rounded-3xl p-8 flex flex-col justify-center">
                <h2 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[var(--color-primary)]" /> Target Analysis Breakdown
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-sm font-semibold text-white/80 flex items-center gap-2"><Globe className="w-4 h-4 text-[var(--color-safe)]" /> Network & Certificate Details</span>
                      <span className="text-xs font-mono font-bold text-white/50">{result.networkPoints} / 45</span>
                    </div>
                    <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 p-0.5">
                      <div className="h-full rounded-full bg-gradient-to-r from-[var(--color-safe)]/50 to-[var(--color-safe)] shadow-[0_0_10px_var(--color-safe)]" style={{ width: `${(result.networkPoints / 45) * 100}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-sm font-semibold text-white/80 flex items-center gap-2"><Eye className="w-4 h-4 text-[var(--color-suspicious)]" /> Content & Visual Analysis</span>
                      <span className="text-xs font-mono font-bold text-white/50">{result.visualPoints} / 35</span>
                    </div>
                    <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 p-0.5">
                      <div className="h-full rounded-full bg-gradient-to-r from-[var(--color-suspicious)]/50 to-[var(--color-suspicious)] shadow-[0_0_10px_var(--color-suspicious)]" style={{ width: `${(result.visualPoints / 35) * 100}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-sm font-semibold text-white/80 flex items-center gap-2"><Search className="w-4 h-4 text-[var(--color-primary)]" /> Lexical Analysis</span>
                      <span className="text-xs font-mono font-bold text-white/50">{result.lexicalPoints} / 20</span>
                    </div>
                    <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 p-0.5">
                      <div className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)]/50 to-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]" style={{ width: `${(result.lexicalPoints / 20) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-1 lg:col-span-4 glass-panel rounded-3xl p-6 flex flex-col justify-center items-center">
                <h2 className="text-sm font-bold text-white/50 tracking-widest uppercase mb-4 self-start">Safety Profile</h2>
                <div className="w-full h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 600 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 45]} tick={false} axisLine={false} />
                      <Radar name="Score" dataKey="score" stroke="var(--color-primary)" strokeWidth={2} fill="var(--color-primary)" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
