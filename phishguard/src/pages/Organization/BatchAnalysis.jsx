import { useState } from 'react';
import { Upload, FileText, CheckCircle2, Play } from 'lucide-react';

export default function BatchAnalysis() {
  const [urls, setUrls] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [fileAttached, setFileAttached] = useState(false);

  const handleAnalyze = () => {
    if (!urls.trim() && !fileAttached) return;
    setIsAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
    }, 2500);
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileAttached(true);
      setUrls((prev) => prev ? prev + '\n[Attached File: ' + e.target.files[0].name + ']' : '[Attached File: ' + e.target.files[0].name + ']');
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Batch Analysis</h1>
        <p className="mt-2 text-slate-600">Scan thousands of URLs simultaneously using our high-throughput detection API.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-1 bg-slate-50 border-b border-slate-200 flex">
          <div className="flex gap-2 px-4 py-2 border-b-2 border-phishguard-600 text-phishguard-700 font-medium text-sm flex-1 items-center">
            <FileText className="w-4 h-4" />
            Input Data
          </div>
        </div>
        <div className="p-6 space-y-4 relative">
          <label className="block text-sm font-medium text-slate-700">Paste URLs or IP addresses (one per line)</label>
          <textarea
            className="w-full h-64 bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-phishguard-500/50 transition-all resize-none"
            placeholder="https://example.com&#10;192.168.1.1&#10;malicious-domain.org"
            value={urls}
            onChange={(e) => setUrls(e.target.value)}
            disabled={isAnalyzing}
          />
          <div className="flex flex-col sm:flex-row justify-between items-center pt-2 gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".txt,.csv"
                onChange={handleFileUpload}
                disabled={isAnalyzing}
              />
              <label
                htmlFor="file-upload"
                className={`flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors cursor-pointer w-full sm:w-auto ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <Upload className="w-4 h-4" />
                Upload .csv or .txt
              </label>
              <span className="text-xs text-slate-500 hidden sm:block">Max file size: 50MB</span>
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || (!urls.trim() && !fileAttached)}
              className="w-full sm:w-auto bg-phishguard-600 hover:bg-phishguard-700 disabled:opacity-75 text-white font-medium rounded-lg px-8 py-2.5 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Analyze All URLs
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {analyzed && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-100 rounded-full text-emerald-600 shrink-0">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-emerald-900">Analysis Complete</h3>
              <p className="text-emerald-700 mt-1">1,245 URLs scanned successfully.</p>
            </div>
          </div>
          <div className="flex justify-center md:justify-end gap-8 w-full md:w-auto border-t md:border-t-0 md:border-l border-emerald-200 pt-4 md:pt-0 md:pl-8">
            <div className="text-center">
              <span className="block text-2xl font-bold text-emerald-700">1,212</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Safe</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-rose-600">33</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">Malicious</span>
            </div>
          </div>
          <button className="w-full md:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors whitespace-nowrap shadow-sm">
            View Detailed Report
          </button>
        </div>
      )}
    </div>
  );
}
