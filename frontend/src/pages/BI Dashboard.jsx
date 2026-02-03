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
          <a href="/" className="hover:text-white transition">Home</a>
          <a href="/dashboard" className="hover:text-white transition">Dashboard</a>
          <a href="/bi-dashboard" className="hover:text-white transition">BI Dashboard</a>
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

const BIDashboard = () => {
  const [datasets, setDatasets] = useState([
    { id: 1, name: 'Sales Overview', biTool: 'Looker', status: 'published', lastPublished: '2 min ago', rows: 12400, size: '8.2 MB' },
    { id: 2, name: 'Customer Analytics', biTool: 'Tableau', status: 'published', lastPublished: '15 min ago', rows: 8900, size: '5.1 MB' },
    { id: 3, name: 'Order Metrics', biTool: 'Power BI', status: 'publishing', lastPublished: 'In progress', rows: 15600, size: '12.4 MB' },
    { id: 4, name: 'Inventory Data', biTool: 'Metabase', status: 'failed', lastPublished: '1 hour ago', rows: 0, size: '0 MB' }
  ]);
  const [tools, setTools] = useState([
    { id: 1, name: 'Looker Studio', status: 'connected', datasets: 3, lastSync: '2 min ago' },
    { id: 2, name: 'Tableau Online', status: 'connected', datasets: 2, lastSync: '5 min ago' },
    { id: 3, name: 'Power BI', status: 'error', datasets: 0, lastSync: '1 hour ago' },
    { id: 4, name: 'Metabase', status: 'connected', datasets: 1, lastSync: '10 min ago' }
  ]);
  const [logs, setLogs] = useState([
    { id: 1, dataset: 'Sales Overview', biTool: 'Looker', status: 'success', time: '10:02', message: 'Published 12,400 rows' },
    { id: 2, dataset: 'Customer Analytics', biTool: 'Tableau', status: 'success', time: '09:45', message: 'Published 8,900 rows' },
    { id: 3, dataset: 'Inventory Data', biTool: 'Metabase', status: 'failed', time: '09:30', message: 'Connection timeout' },
    { id: 4, dataset: 'Order Metrics', biTool: 'Power BI', status: 'success', time: '09:15', message: 'Published 15,600 rows' }
  ]);
  const [schedules, setSchedules] = useState([
    { id: 1, dataset: 'Sales Overview', schedule: '0 9 * * *', next: 'Tomorrow 9:00 AM', status: 'active' },
    { id: 2, dataset: 'Customer Analytics', schedule: '0 */6 * * *', next: 'Today 3:00 PM', status: 'active' },
    { id: 3, dataset: 'Order Metrics', schedule: '0 0 * * 1', next: 'Monday 12:00 AM', status: 'paused' }
  ]);
  const [metrics, setMetrics] = useState({ successRate: 96, avgTime: 3.2, totalDatasets: 12, dataVolume: 127 });
  const [refreshing, setRefreshing] = useState(false);

  const statusColor = (s) => {
    switch (s) {
      case 'published':
      case 'connected':
      case 'success':
        return 'text-green-400';
      case 'publishing':
        return 'text-indigo-400';
      case 'failed':
      case 'error':
        return 'text-red-400';
      case 'paused':
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };

  const toggleSchedule = (id) => {
    setSchedules(schedules.map(s => s.id === id ? { ...s, status: s.status === 'active' ? 'paused' : 'active' } : s));
  };

  const refreshData = async () => {
    setRefreshing(true);
    // TODO: connect API endpoints /api/bi-dashboard/datasets, sync-logs, schedules, metrics [GET]
    setTimeout(() => {
      setMetrics({ successRate: Math.floor(Math.random() * 10) + 90, avgTime: (Math.random() * 2 + 2).toFixed(1), totalDatasets: 12, dataVolume: Math.floor(Math.random() * 50) + 100 });
      setRefreshing(false);
    }, 1000);
  };

  const retryPublish = (id) => {
    setDatasets(datasets.map(d => d.id === id ? { ...d, status: 'publishing', lastPublished: 'Retrying...' } : d));
    setTimeout(() => {
      setDatasets(datasets.map(d => d.id === id ? { ...d, status: 'published', lastPublished: 'Just now' } : d));
    }, 2000);
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">BI Dashboard</h1>
          <div className="flex items-center gap-4">
            <button onClick={refreshData} disabled={refreshing} className="px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center gap-2 disabled:opacity-50">
              <Icon name="RefreshCw" className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Publish Dataset</button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Published Datasets</h2>
              <div className="space-y-3">
                {datasets.map(d => (
                  <div key={d.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                    <div className="flex items-center gap-3">
                      <Icon name="Database" className="w-5 h-5 text-[#5E6AD2]" />
                      <div>
                        <div className="font-medium">{d.name}</div>
                        <div className="text-xs text-gray-400">{d.biTool} · {d.rows.toLocaleString()} rows · {d.size}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs text-gray-400">Last published</div>
                        <div className="text-sm">{d.lastPublished}</div>
                      </div>
                      {d.status === 'failed' && (
                        <button onClick={() => retryPublish(d.id)} className="px-2 py-1 rounded bg-red-500/20 text-red-300 text-xs hover:bg-red-500/30 transition">Retry</button>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${d.status === 'published' ? 'bg-green-500/20 text-green-300' : d.status === 'publishing' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-red-500/20 text-red-300'}`}>{d.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">BI Tool Overview</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {tools.map(t => (
                  <div key={t.id} className="rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{t.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${t.status === 'connected' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>{t.status}</span>
                    </div>
                    <div className="text-xs text-gray-400 mb-3">Last sync: {t.lastSync}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{t.datasets} datasets</span>
                      <button onClick={() => setTools(tools.map(tt => tt.id === t.id ? { ...tt, lastSync: 'Just now' } : tt))} className="px-3 py-1 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition text-xs">Sync</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Publishing Logs</h2>
              <div className="space-y-2 max-h-64 overflow-auto">
                {logs.map(l => (
                  <div key={l.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-3">
                    <div className="flex items-center gap-3">
                      <Icon name={l.status === 'success' ? 'CheckCircle' : 'XCircle'} className={`w-5 h-5 ${statusColor(l.status)}`} />
                      <div>
                        <div className="text-sm font-medium">{l.dataset}</div>
                        <div className="text-xs text-gray-400">{l.biTool} · {l.message}</div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{l.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Sync Schedule Calendar</h2>
              <div className="grid grid-cols-7 gap-1 text-xs text-gray-400 mb-2">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d} className="text-center">{d}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 1;
                  const hasSync = day > 0 && day <= 30 && [3, 7, 11, 15, 19, 23, 27, 31].includes(day);
                  return (
                    <div key={i} className={`h-8 rounded border flex items-center justify-center text-xs ${day < 1 || day > 30 ? 'border-transparent opacity-30' : hasSync ? 'border-[#5E6AD2] bg-[#5E6AD2]/20' : 'border-gray-800'}`}>
                      {day > 0 && day <= 30 ? day : ''}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 space-y-2">
                {schedules.map(s => (
                  <div key={s.id} className="flex items-center justify-between rounded-lg bg-[#0B0C10] border border-gray-800 p-2">
                    <div>
                      <div className="text-xs font-medium">{s.dataset}</div>
                      <div className="text-xs text-gray-400">{s.next}</div>
                    </div>
                    <button onClick={() => toggleSchedule(s.id)} className={`text-xs px-2 py-1 rounded ${s.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-700 text-gray-300'}`}>{s.status}</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Performance Metrics</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Success Rate</span>
                    <span className="font-medium">{metrics.successRate}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div className="h-2 rounded-full bg-green-400" style={{ width: `${metrics.successRate}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Avg Publish Time</span>
                    <span className="font-medium">{metrics.avgTime} min</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div className="h-2 rounded-full bg-[#5E6AD2]" style={{ width: `${(metrics.avgTime / 5) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Total Datasets</span>
                    <span className="font-medium">{metrics.totalDatasets}</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Data Volume</span>
                    <span className="font-medium">{metrics.dataVolume} MB</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Plus" className="w-4 h-4" /> Publish Dataset</button>
                <button onClick={() => setLogs([...logs, { id: Date.now(), dataset: 'Manual Sync', biTool: 'All', status: 'success', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), message: 'Manual sync triggered' }])} className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="RefreshCw" className="w-4 h-4" /> Sync All</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Download" className="w-4 h-4" /> Export Report</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BIDashboard;