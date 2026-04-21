import { useState, useEffect } from 'react';
import { Search, Download, ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
import { getSafetyPalette } from '../../utils/safety';

export default function ScanHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [scans, setScans] = useState([]);
  
  const fetchScans = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/scans');
      const data = await response.json();
      setScans(data);
    } catch (error) {
      console.error('Failed to fetch scans:', error);
    }
  };

  useEffect(() => {
    fetchScans();
    window.addEventListener('scan-updated', fetchScans);
    return () => window.removeEventListener('scan-updated', fetchScans);
  }, []);

  const filteredScans = scans.filter(scan => 
    scan.url.toLowerCase().includes(searchTerm.toLowerCase()) || 
    scan.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Scan History</h1>
          <p className="mt-2 text-slate-600">Comprehensive log of all URL analyses performed across your organization.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-phishguard-500/50">
          <Download className="w-4 h-4" />
          Export History
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by URL or Scan ID..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-phishguard-500/50 transition-all text-slate-900"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="text-sm text-slate-500 font-medium">
            Showing {filteredScans.length} results
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200 uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4">Scan ID</th>
                <th className="px-6 py-4">URL</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 w-48">Safety Score</th>
                <th className="px-6 py-4">Scanned By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredScans.map((scan) => {
                const actualSafetyScore = 100 - scan.score;
                const palette = getSafetyPalette(actualSafetyScore);
                
                return (
                <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs">{scan.id}</td>
                  <td className="px-6 py-4 w-96 truncate max-w-xs xl:max-w-md block" title={scan.url}>
                    {scan.url}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${palette.badgeBg}`}>
                      {palette.statusKey === 'danger' ? <ShieldAlert className="w-3.5 h-3.5" /> : palette.statusKey === 'suspicious' ? <AlertTriangle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                      {palette.badgeText}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${palette.progressBarBg}`} 
                          style={{ width: `${actualSafetyScore}%` }} 
                        />
                      </div>
                      <span className={`text-xs font-medium w-6 text-right ${palette.scoreText}`}>{actualSafetyScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900">{scan.user}</span>
                      <span className="text-xs text-slate-500">{scan.date}</span>
                    </div>
                  </td>
                </tr>
                );
              })}
              {filteredScans.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                    No scans match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
