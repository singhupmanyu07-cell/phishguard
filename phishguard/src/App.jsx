import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Scanner from './pages/Scanner';
import ModelInfo from './pages/ModelInfo';
import Learn from './pages/Learn';
import Extension from './pages/Extension';
import Dashboard from './pages/Organization/Dashboard';
import ScanHistory from './pages/Organization/ScanHistory';
import BatchAnalysis from './pages/Organization/BatchAnalysis';
import AlertsReports from './pages/Organization/AlertsReports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/scanner" replace />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="model-info" element={<ModelInfo />} />
          <Route path="learn" element={<Learn />} />
          <Route path="extension" element={<Extension />} />
          <Route path="org/dashboard" element={<Dashboard />} />
          <Route path="org/scan-history" element={<ScanHistory />} />
          <Route path="org/batch-analysis" element={<BatchAnalysis />} />
          <Route path="org/alerts-reports" element={<AlertsReports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
