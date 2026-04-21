import { useState } from 'react';
import { Search, ShieldAlert, ShieldCheck, Activity, Globe, FileText, ScanLine, AlertTriangle, Cpu } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { getSafetyPalette } from '../utils/safety';

export default function Scanner() {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [useMLEngine, setUseMLEngine] = useState(true);

  const handleBlock = () => {
    setToastMessage(`Domain ${url} has been successfully blocked.`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const demoCases = [
    { label: 'Safe Site', url: 'https://github.com/microsoft' },
    { label: 'Amazon Phishing', url: 'http://amazon-security-update-verify.com' },
    { label: 'Suspicious IP', url: 'http://192.168.1.100/login.php' }
  ];

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    
    setIsScanning(true);
    setResult(null);
    
    try {
      const mlResponse = await fetch(useMLEngine ? 'http://localhost:8000/api/scan/ml' : 'http://localhost:8000/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url })
      });
      
      const mlData = await mlResponse.json();
      const scanScore = mlData.riskScore;
      const scanStatus = mlData.status;

      try {
        await fetch('http://localhost:3001/api/save-scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: url,
            status: scanStatus,
            score: scanScore,
            user: 'upmanyu@phishguard.com'
          })
        });
        window.dispatchEvent(new Event('scan-updated'));
      } catch (error) {
        console.error('Failed to save scan to history database:', error);
      }
      
      const networkPts = mlData.networkPoints;
      const visualPts = mlData.visualPoints;
      const lexicalPts = mlData.lexicalPoints;
      
      const actualSafetyScore = 100 - scanScore; // Safety is inversely proportional to API Risk Score
      
      const paletteStatus = getSafetyPalette(actualSafetyScore).statusKey;
      let uiMessage = 'Pass: No Threats Detected';
      if (paletteStatus === 'danger') {
        uiMessage = 'Block: Malicious Site Detected';
      } else if (paletteStatus === 'suspicious') {
        uiMessage = 'Warning: Potential Risk Detected';
      }
      
      // Calculate true risk percentages based on max points for each category
      // Max points: Network = 45, Content (Visual) = 35, Lexical = 20
      const networkRisk = Math.max(0, Math.round(((45 - networkPts) / 45) * 100));
      const visualRisk = Math.max(0, Math.round(((35 - visualPts) / 35) * 100));
      const lexicalRisk = Math.max(0, Math.round(((20 - lexicalPts) / 20) * 100));

      setResult({
        status: paletteStatus,
        message: uiMessage,
        score: actualSafetyScore,
        network: networkPts,
        content: visualPts,
        lexical: lexicalPts,
        chartData: [
          // Radar plots Risk (High Risk = Far from center)
          { subject: 'Network Risk', value: networkRisk, fullMark: 100 },
          { subject: 'Content Risk', value: visualRisk, fullMark: 100 },
          { subject: 'Lexical Risk', value: lexicalRisk, fullMark: 100 },
        ],
        details: mlData.details
      });

    } catch (error) {
      console.error('Error during ML scan:', error);
      setResult({
        status: 'danger',
        message: 'Error: ML Engine Unreachable',
        score: 100,
        network: 0,
        content: 0,
        lexical: 0,
        chartData: [
          { subject: 'Network Risk', value: 100, fullMark: 100 },
          { subject: 'Content Risk', value: 100, fullMark: 100 },
          { subject: 'Lexical Risk', value: 100, fullMark: 100 },
        ]
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12 pb-24">
      <div className="text-center max-w-3xl mx-auto mt-12 mb-8">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          URL Scanner
        </h1>
        <p className="text-xl text-slate-600">
          Enter any URL to analyze its risk profile against our real-time threat detection models.
        </p>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
          <ScanLine className="w-5 h-5 text-phishguard-600" />
          Initiate URL Scan
        </div>
        <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
            <input
              type="text"
              placeholder="https://suspect-domain.com/login"
              className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl text-lg text-slate-900 font-mono focus:outline-none focus:ring-4 focus:ring-phishguard-500/20 focus:border-phishguard-500 transition-all shadow-inner"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isScanning}
            />
          </div>
          <button
            type="submit"
            disabled={isScanning || !url.trim()}
            className="bg-phishguard-600 hover:bg-phishguard-700 disabled:opacity-75 disabled:cursor-not-allowed text-white font-bold rounded-2xl px-10 py-5 transition-all flex items-center justify-center gap-3 text-lg min-w-[200px] shadow-lg shadow-phishguard-600/30 hover:shadow-phishguard-600/50 hover:-translate-y-0.5"
          >
            {isScanning ? (
              <>
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-6 h-6" />
                Analyze
              </>
            )}
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500">Quick Demo:</span>
            {demoCases.map((demo) => (
              <button
                key={demo.label}
                type="button"
                onClick={() => setUrl(demo.url)}
                disabled={isScanning}
                className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                {demo.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setUseMLEngine(!useMLEngine)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-phishguard-500 focus:ring-offset-2 ${useMLEngine ? 'bg-phishguard-600' : 'bg-slate-300'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${useMLEngine ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
            <span className="text-sm font-semibold text-slate-700 flex items-center gap-1">
              <Cpu className="w-4 h-4 text-phishguard-500" /> True ML Engine
            </span>
          </div>
        </div>
      </div>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 max-w-5xl mx-auto space-y-6">
          <div className={`p-6 rounded-2xl border flex items-center gap-6 shadow-sm ${getSafetyPalette(result.status).bannerBg}`}>
            <div className={`p-4 rounded-full ${getSafetyPalette(result.status).iconBg}`}>
              {result.status === 'danger' ? <ShieldAlert className="w-10 h-10" /> : result.status === 'suspicious' ? <AlertTriangle className="w-10 h-10" /> : <ShieldCheck className="w-10 h-10" />}
            </div>
            <div>
              <h2 className={`text-3xl font-bold ${getSafetyPalette(result.status).textTitle}`}>
                {result.message}
              </h2>
              <p className={`text-lg mt-1 font-mono ${getSafetyPalette(result.status).textSub}`}>
                {url}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
              <h3 className="text-lg font-bold text-slate-700 mb-6 uppercase tracking-wider">Overall Safety Score</h3>
              <div className="relative">
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle cx="96" cy="96" r="88" className="stroke-slate-100" strokeWidth="16" fill="none" />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    className={`transition-all duration-1000 ease-out ${getSafetyPalette(result.status).gaugeStroke}`}
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 88}
                    strokeDashoffset={2 * Math.PI * 88 * (1 - result.score / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-6xl font-black mb-1 ${getSafetyPalette(result.status).scoreText}`}>{result.score}</span>
                  <span className={`text-sm font-bold uppercase tracking-widest ${getSafetyPalette(result.status).scoreDivider}`}>/ 100</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-phishguard-600" />
                  Detailed Scorecard
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="font-semibold text-slate-700 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-slate-400" /> Network Points
                      </span>
                      <span className="font-bold text-slate-900">{result.network}/45</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${getSafetyPalette(result.status).progressBarBg}`} style={{ width: `${(result.network / 45) * 100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="font-semibold text-slate-700 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-400" /> Content Points
                      </span>
                      <span className="font-bold text-slate-900">{result.content}/35</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${getSafetyPalette(result.status).progressBarBg}`} style={{ width: `${(result.content / 35) * 100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="font-semibold text-slate-700 flex items-center gap-2">
                        <ScanLine className="w-4 h-4 text-slate-400" /> Lexical Points
                      </span>
                      <span className="font-bold text-slate-900">{result.lexical}/20</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${getSafetyPalette(result.status).progressBarBg}`} style={{ width: `${(result.lexical / 20) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col h-full bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <h3 className="text-center text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Risk Profile</h3>
                <div className="flex-1 w-full min-h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.chartData}>
                      <PolarGrid stroke="#cbd5e1" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Tooltip />
                      <Legend />
                      <Radar name={url} dataKey="value" stroke={getSafetyPalette(result.status).radarHex} fill={getSafetyPalette(result.status).radarHex} fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {result.details && result.details.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-phishguard-600" />
                AI Inference Details
              </h3>
              <ul className="space-y-2">
                {result.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-phishguard-500 mt-0.5">•</span>
                    <span className="font-medium text-sm leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.status === 'danger' && (
            <div className="flex justify-center mt-8 pb-4">
              <button 
                onClick={handleBlock} 
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 px-10 rounded-2xl shadow-lg shadow-rose-500/30 transition-all flex items-center gap-3 hover:-translate-y-0.5 text-lg"
              >
                <ShieldAlert className="w-6 h-6" />
                BLOCK DOMAIN
              </button>
            </div>
          )}

          {toastMessage && (
             <div className="fixed bottom-8 right-8 bg-slate-900 border border-slate-700 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 z-50">
               <ShieldCheck className="w-5 h-5 text-emerald-400" />
               <span className="font-medium text-sm">{toastMessage}</span>
             </div>
          )}
        </div>
      )}
    </div>
  );
}
