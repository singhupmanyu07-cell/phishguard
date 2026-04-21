import { useState, useEffect } from 'react';
import { ShieldAlert, Users, Target, Activity, Search, AlertTriangle, ShieldX, Scan } from 'lucide-react';

export default function Dashboard() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanUrl, setScanUrl] = useState('');
  const [scanResult, setScanResult] = useState(null);
  
  const [scans, setScans] = useState([]);
  
  const fetchScans = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/scans');
      const data = await response.json();
      setScans(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchScans();
    window.addEventListener('scan-updated', fetchScans);
    return () => window.removeEventListener('scan-updated', fetchScans);
  }, []);

  const totalScans = 1492034 + scans.length;
  const threatsBlocked = 18293 + scans.filter(s => s.status === 'DANGER').length;

  const kpis = [
    { label: 'Total Scans (30d)', value: totalScans.toLocaleString(), icon: Activity, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Threats Blocked', value: threatsBlocked.toLocaleString(), icon: ShieldAlert, color: 'text-phishguard-600', bg: 'bg-phishguard-100' },
    { label: 'Protected Users', value: '4,520', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Detection Rate', value: '98.7%', icon: Target, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  const commonThreats = [
    { name: 'Credential Phishing', percentage: 68, color: 'bg-rose-500' },
    { name: 'Malware Delivery', percentage: 15, color: 'bg-amber-500' },
    { name: 'Spear Phishing', percentage: 12, color: 'bg-phishguard-500' },
    { name: 'Business Email Compromise', percentage: 5, color: 'bg-blue-500' },
  ];

  const recentThreatsBase = [
    { url: 'paypal-login-secure-auth.com', type: 'Credential Theft', time: '2 mins ago', risk: 'High' },
    { url: 'microsoft-office365-verify.net', type: 'Brand Spoof', time: '14 mins ago', risk: 'High' },
    { url: 'dhl-package-tracking-info.org', type: 'Malware', time: '1 hour ago', risk: 'Critical' },
    { url: 'apple-id-support-recover.io', type: 'Credential Theft', time: '3 hours ago', risk: 'High' }
  ];
  
  const dynamicThreats = scans.filter(s => s.status === 'DANGER').map(s => ({
    url: s.url,
    type: 'Detected Threat',
    time: 'Just now',
    risk: s.score < 30 ? 'Critical' : 'High'
  }));
  
  const recentThreats = [...dynamicThreats, ...recentThreatsBase].slice(0, 4);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!scanUrl.trim()) return;
    setIsScanning(true);
    setScanResult(null);
    
    try {
      // Fetch real ML predictions from the FastAPI Backend
      const mlResponse = await fetch('http://localhost:8000/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: scanUrl })
      });
      
      const mlData = await mlResponse.json();
      const scanScore = mlData.riskScore;
      const scanStatus = mlData.status;

      // Save to Express Database
      try {
        await fetch('http://localhost:3001/api/save-scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: scanUrl,
            status: scanStatus,
            score: scanScore,
            user: 'upmanyu@phishguard.com'
          })
        });
        window.dispatchEvent(new Event('scan-updated'));
      } catch (error) {
        console.error('Failed to save scan:', error);
      }
    
      if (scanStatus === 'DANGEROUS') {
        setScanResult({
          status: 'malicious',
          score: scanScore,
          categories: ['Phishing', 'Deceptive Domain']
        });
      } else {
        setScanResult({
          status: 'safe',
          score: scanScore,
          categories: ['Verified Content']
        });
      }
      
    } catch (error) {
      console.error('Error during ML scan:', error);
      setScanResult({
        status: 'malicious',
        score: 100,
        categories: ['Engine Unreachable']
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Organization Dashboard</h1>
        <p className="mt-2 text-slate-600">Overview of threat landscape and organizational security status.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 transform translate-x-10 -translate-y-10 opacity-5">
          <Scan className="w-64 h-64 text-slate-900" />
        </div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2 relative z-10">
          <Search className="w-5 h-5 text-phishguard-600" />
          Quick URL Scan
        </h2>
        <form onSubmit={handleScan} className="flex gap-4 relative z-10">
          <input
            type="text"
            placeholder="https://example.com"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-phishguard-500/50 focus:border-phishguard-500 transition-all font-mono text-sm"
            value={scanUrl}
            onChange={(e) => setScanUrl(e.target.value)}
            disabled={isScanning}
          />
          <button
            type="submit"
            disabled={isScanning || !scanUrl.trim()}
            className="bg-phishguard-600 hover:bg-phishguard-700 disabled:opacity-75 text-white font-medium rounded-lg px-8 py-3 transition-colors flex items-center justify-center min-w-[140px]"
          >
            {isScanning ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Scanning...
              </span>
            ) : (
              'Scan Now'
            )}
          </button>
        </form>

        {scanResult && scanResult.status === 'malicious' && (
          <div className="mt-6 p-4 rounded-lg bg-rose-50 border border-rose-100 flex items-start gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="p-2 bg-rose-100 rounded-lg shrink-0">
              <ShieldX className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <h3 className="font-semibold text-rose-900">Malicious Threat Detected</h3>
              <p className="text-sm text-rose-700 mt-1">This URL matches patterns associated with {scanResult.categories.join(' and ')}.</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="text-xs font-semibold bg-white border border-rose-200 text-rose-700 px-2 py-1 rounded">
                  Safety Score: {scanResult.score}/100
                </span>
                <button className="text-xs font-medium text-rose-700 hover:text-rose-900 underline">View Full Analysis</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((m) => (
          <div key={m.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center hover:border-phishguard-300 transition-colors duration-200">
            <div className={`p-3 rounded-xl mb-4 ${m.bg}`}>
              <m.icon className={`w-8 h-8 ${m.color}`} />
            </div>
            <p className="text-3xl font-bold text-slate-900">{m.value}</p>
            <p className="text-sm font-medium text-slate-500 mt-1">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-phishguard-600" />
            Most Common Threats
          </h2>
          <div className="space-y-6">
            {commonThreats.map((threat) => (
              <div key={threat.name}>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-700">{threat.name}</span>
                  <span className="text-slate-900">{threat.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${threat.color} rounded-full`} style={{ width: `${threat.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500" />
            Recent Threats Detected
          </h2>
          <div className="flex-1 border border-slate-100 rounded-lg overflow-hidden flex flex-col bg-slate-50">
            {recentThreats.map((threat, index) => (
              <div key={index} className={`p-4 flex items-center justify-between ${index !== recentThreats.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="flex-1 min-w-0 pr-4">
                  <p className="text-sm font-medium text-slate-900 truncate font-mono">{threat.url}</p>
                  <p className="text-xs text-slate-500 mt-1">{threat.type} • {threat.time}</p>
                </div>
                <div className="shrink-0">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold ${threat.risk === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-rose-50 text-rose-600'}`}>
                    {threat.risk}
                  </span>
                </div>
              </div>
            ))}
            <div className="p-3 bg-white border-t border-slate-100 mt-auto text-center">
              <button className="text-sm font-medium text-phishguard-600 hover:text-phishguard-700">View All Threats</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
