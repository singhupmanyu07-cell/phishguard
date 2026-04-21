import { Outlet, NavLink } from 'react-router-dom';
import { Shield, BookOpen, Download, LayoutDashboard, History, FileSearch, Bell, ShieldCheck, ScanLine } from 'lucide-react';

const mainNavigation = [
  { name: 'Scanner', href: '/scanner', icon: ScanLine },
  { name: 'Model Info', href: '/model-info', icon: Shield },
  { name: 'Learn', href: '/learn', icon: BookOpen },
  { name: 'Extension', href: '/extension', icon: Download },
];

const orgNavigation = [
  { name: 'Dashboard', href: '/org/dashboard', icon: LayoutDashboard },
  { name: 'Scan History', href: '/org/scan-history', icon: History },
  { name: 'Batch Analysis', href: '/org/batch-analysis', icon: FileSearch },
  { name: 'Alerts & Reports', href: '/org/alerts-reports', icon: Bell },
];

export default function Layout() {
  return (
    <div className="flex h-screen bg-grid-pattern">
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full shadow-sm drop-shadow-sm z-10 relative">
        <div className="h-16 flex items-center px-6 border-b border-slate-200 gap-3">
          <div className="bg-phishguard-600 p-1.5 rounded-lg">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-phishguard-900 to-phishguard-600 bg-clip-text text-transparent">
            PhishGuard
          </span>
        </div>
        <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-8">
          <div>
            <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Core Platform
            </div>
            <nav className="space-y-1">
              {mainNavigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                      isActive
                        ? 'bg-phishguard-50 text-phishguard-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        className={`mr-3 flex-shrink-0 h-5 w-5 ${
                          isActive ? 'text-phishguard-600' : 'text-slate-400 group-hover:text-slate-500'
                        }`}
                      />
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
          <div>
            <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Organization
            </div>
            <nav className="space-y-1">
              {orgNavigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                      isActive
                        ? 'bg-phishguard-50 text-phishguard-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        className={`mr-3 flex-shrink-0 h-5 w-5 ${
                          isActive ? 'text-phishguard-600' : 'text-slate-400 group-hover:text-slate-500'
                        }`}
                      />
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none h-full bg-grid-pattern">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
