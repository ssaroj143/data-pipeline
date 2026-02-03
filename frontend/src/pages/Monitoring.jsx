import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050506]/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-white">DataFlow</div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          <a href="/dashboard" className="hover:text-white transition">Dashboard</a>
          <a href="/workspaces" className="hover:text-white transition">Workspaces</a>
          <a href="/monitoring" className="hover:text-white transition">Monitoring</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition"><Icon name="Bell" className="w-5 h-5" /></button>
          <button className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition"><Icon name="HelpCircle" className="w-5 h-5" /></button>
          <img
            src="https://image.pollinations.ai/prompt/professional%20business%20woman%20avatar?width=64&height=64&nologo=true"
            alt="Profile"
            className="w-8 h-8 rounded-full"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/64x64/e2e8f0/64748b?text=U';
            }}
          />
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-[#050506] text-gray-400 py-12">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
      <div>
        <div className="text-xl font-bold text-white mb-2">DataFlow</div>
        <p className="text-sm">Connect everything. Automate anything.</p>
      </div>
      <div>
        <div className="text-white font-semibold mb-2">Product</div>
        <ul className="space-y-1 text-sm"><li><a href="#" className="hover:text-white">Features</a></li><li><a href="#" className="hover:text-white">Pricing</a></li><li><a href="#" className="hover:text-white">API</a></li></ul>
      </div>
      <div>
        <div className="text-white font-semibold mb-2">Company</div>
        <ul className="space-y-1 text-sm"><li><a href="#" className="hover:text-white">About</a></li><li><a href="#" className="hover:text-white">Careers</a></li><li><a href="#" className="hover:text-white">Contact</a></li></ul>
      </div>
      <div>
        <div className="text-white font-semibold mb-2">Legal</div>
        <ul className="space-y-1 text-sm"><li><a href="#" className="hover:text-white">Privacy</a></li><li><a href="#" className="hover:text-white">Terms</a></li></ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-8 border-t border-gray-800 pt-6 text-center text-xs">© 2025 DataFlow. All rights reserved.</div>
  </footer>
);

const Monitoring = () => {
  const [health, setHealth] = useState([
    { service: 'API Gateway', status: 'operational', uptime: 99.9 },
    { service: 'Pipeline Engine', status: 'operational', uptime: 98.7 },
    { service: 'BI Sync Service', status: 'degraded', uptime: 95.2 },
    { service: 'Database', status: 'operational', uptime: 99.5 }
  ]);
  const [metrics, setMetrics] = useState({
    cpu: 68,
    memory: 74,
    disk: 52,
    network: 31
  });
  const [alerts, setAlerts] = useState([
    { id: 1, severity: 'warning', message: 'High memory usage detected', time: '2 min ago' },
    { id: 2, severity: 'error', message: 'BI sync service connection timeout', time: '5 min ago' },
    { id: 3, severity: 'info', message: 'Pipeline execution completed successfully', time: '10 min ago' }
  ]);
  const [jobs] = useState([
    { id: 1, name: 'CRM Sync', success: 97, avgTime: '45s', lastRun: '2 min ago' },
    { id: 2, name: 'ETL Orders', success: 94, avgTime: '1m 12s', lastRun: '15 min ago' },
    { id: 3, name: 'Analytics Export', success: 89, avgTime: '2m 30s', lastRun: '1 hour ago' }
  ]);
  const [syncStats, setSyncStats] = useState([
    { tool: 'Looker', status: 'syncing', lastSync: '2 min ago', datasets: 3 },
    { tool: 'Tableau', status: 'failed', lastSync: '5 min ago', datasets: 0 },
    { tool: 'Power BI', status: 'synced', lastSync: '1 min ago', datasets: 5 },
    { tool: 'Metabase', status: 'pending', lastSync: '10 min ago', datasets: 1 }
  ]);

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const refreshHealth = () => {
    // TODO: connect API endpoint /api/monitoring/health [GET]
    setHealth(health.map(h => ({ ...h, uptime: Math.min(99.9, h.uptime + (Math.random() - 0.5) * 0.2) })));
  };

  const statusColor = (s) => {
    switch (s) {
      case 'operational':
      case 'synced':
        return 'text-green-400';
      case 'degraded':
      case 'warning':
      case 'pending':
        return 'text-yellow-400';
      case 'failed':
      case 'error':
        return 'text-red-400';
      case 'syncing':
        return 'text-indigo-400';
      default:
        return 'text-gray-400';
    }
  };

  const severityBg = (s) => {
    switch (s) {
      case 'warning': return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300';
      case 'error': return 'bg-red-500/10 border-red-500/30 text-red-300';
      default: return 'bg-gray-800 border-gray-700 text-gray-300';
    }
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Monitoring</h1>
          <button onClick={refreshHealth} className="px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center gap-2"><Icon name="RefreshCw" className="w-4 h-4" /> Refresh</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">System Health</h2>
              <div className="space-y-3">
                {health.map(h => (
                  <div key={h.service} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                    <div className="flex items-center gap-3">
                      <Icon name="Server" className={`w-5 h-5 ${statusColor(h.status)}`} />
                      <div>
                        <div className="font-medium">{h.service}</div>
                        <div className="text-xs text-gray-400">{h.status}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{h.uptime}%</div>
                      <div className="text-xs text-gray-400">uptime</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Resource Usage</h2>
              <div className="space-y-4">
                {[{ label: 'CPU', val: metrics.cpu, color: 'bg-indigo-400' }, { label: 'Memory', val: metrics.memory, color: 'bg-green-400' }, { label: 'Disk', val: metrics.disk, color: 'bg-yellow-400' }, { label: 'Network', val: metrics.network, color: 'bg-purple-400' }].map(m => (
                  <div key={m.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">{m.label}</span>
                      <span className="font-medium">{m.val}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                      <div className={`h-2 rounded-full ${m.color}`} style={{ width: `${m.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Job Performance</h2>
              <div className="space-y-3">
                {jobs.map(j => (
                  <div key={j.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                    <div>
                      <div className="font-medium">{j.name}</div>
                      <div className="text-xs text-gray-400">Last run: {j.lastRun}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-medium">{j.success}%</div>
                        <div className="text-xs text-gray-400">success</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{j.avgTime}</div>
                        <div className="text-xs text-gray-400">avg time</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Error Alerts</h2>
              <div className="space-y-2 max-h-80 overflow-auto">
                {alerts.map(a => (
                  <div key={a.id} className={`rounded-xl border p-3 ${severityBg(a.severity)}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm">{a.message}</div>
                      <button onClick={() => dismissAlert(a.id)} className="text-gray-500 hover:text-white"><Icon name="X" className="w-4 h-4" /></button>
                    </div>
                    <div className="text-xs mt-1 opacity-70">{a.time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">BI Sync Monitoring</h2>
              <div className="space-y-3">
                {syncStats.map(s => (
                  <div key={s.tool} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-3">
                    <div className="flex items-center gap-3">
                      <Icon name="BarChart3" className={`w-5 h-5 ${statusColor(s.status)}`} />
                      <div>
                        <div className="font-medium">{s.tool}</div>
                        <div className="text-xs text-gray-400">{s.lastSync}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">{s.datasets}</div>
                      <div className="text-xs text-gray-400">datasets</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Zap" className="w-4 h-4" /> Restart Service</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Download" className="w-4 h-4" /> Export Logs</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Settings" className="w-4 h-4" /> Alert Settings</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Monitoring;