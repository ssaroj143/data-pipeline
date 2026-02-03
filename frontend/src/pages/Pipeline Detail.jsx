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
          <a href="#pipelines" className="hover:text-white transition">Pipelines</a>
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

const PipelineDetail = () => {
  const [pipeline] = useState({
    id: 42,
    name: 'CRM Sync Pipeline',
    status: 'active',
    created: '2025-01-10',
    author: 'Alice',
    schedule: '0 9 * * *',
    lastRun: '2 hours ago',
    successRate: 97
  });
  const [tab, setTab] = useState('config');
  const [config, setConfig] = useState({
    source: 'postgres',
    table: 'users',
    destination: 'snowflake',
    mapping: 'id:user_id, name:user_name, email:user_email',
    filter: 'updated_at > NOW() - INTERVAL 1 DAY'
  });
  const [versions] = useState([
    { id: 1, version: 'v3.2', date: '2025-06-01', author: 'Alice', changes: 'Added email mapping', active: true },
    { id: 2, version: 'v3.1', date: '2025-05-20', author: 'Bob', changes: 'Fixed filter logic', active: false },
    { id: 3, version: 'v3.0', date: '2025-05-10', author: 'Alice', changes: 'Initial release', active: false }
  ]);
  const [executions, setExecutions] = useState([
    { id: 101, start: '10:02', duration: '45s', status: 'success', rows: 1240 },
    { id: 102, start: '10:00', duration: '2m 10s', status: 'failed', rows: 0 },
    { id: 103, start: '09:58', duration: '30s', status: 'success', rows: 1180 },
    { id: 104, start: '09:55', duration: '50s', status: 'success', rows: 1300 }
  ]);

  const runPipeline = () => {
    // TODO: connect API endpoint /api/pipelines/:id/execute [POST]
    const newExec = { id: Date.now(), start: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), duration: 'running', status: 'running', rows: 0 };
    setExecutions([newExec, ...executions]);
  };

  const rollback = (vid) => {
    // TODO: connect API rollback endpoint
    alert(`Rolled back to ${versions.find(v => v.id === vid).version}`);
  };

  const statusColor = (s) => {
    switch (s) {
      case 'success': return 'text-green-400';
      case 'failed': return 'text-red-400';
      case 'running': return 'text-indigo-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">{pipeline.name}</h1>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${pipeline.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-700 text-gray-300'}`}>{pipeline.status}</span>
            <span className="text-sm text-gray-400">Last run: {pipeline.lastRun}</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={runPipeline} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition flex items-center gap-2"><Icon name="Play" className="w-4 h-4" /> Run Now</button>
            <button className="px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition">Edit</button>
            <button className="px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition">Schedule</button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4 border-b border-gray-800 mb-4">
                {['config', 'versions', 'logs'].map(t => (
                  <button key={t} onClick={() => setTab(t)} className={`pb-3 text-sm font-medium capitalize border-b-2 ${tab === t ? 'border-[#5E6AD2] text-white' : 'border-transparent text-gray-400 hover:text-white'}`}>{t}</button>
                ))}
              </div>

              {tab === 'config' && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1">Source</label>
                      <input value={config.source} onChange={(e) => setConfig({ ...config, source: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Destination</label>
                      <input value={config.destination} onChange={(e) => setConfig({ ...config, destination: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Table</label>
                    <input value={config.table} onChange={(e) => setConfig({ ...config, table: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Field Mapping</label>
                    <textarea value={config.mapping} onChange={(e) => setConfig({ ...config, mapping: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm resize-none" rows="3" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Filter</label>
                    <input value={config.filter} onChange={(e) => setConfig({ ...config, filter: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" />
                  </div>
                  <button className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Save Configuration</button>
                </div>
              )}

              {tab === 'versions' && (
                <div className="space-y-3">
                  {versions.map(v => (
                    <div key={v.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{v.version}</span>
                          {v.active && <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-300">Active</span>}
                        </div>
                        <div className="text-xs text-gray-400">{v.date} · {v.author}</div>
                        <div className="text-xs text-gray-300 mt-1">{v.changes}</div>
                      </div>
                      {!v.active && (
                        <button onClick={() => rollback(v.id)} className="px-3 py-1 rounded-lg border border-gray-700 text-xs hover:border-[#5E6AD2] transition">Rollback</button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {tab === 'logs' && (
                <div className="space-y-2">
                  {executions.map(ex => (
                    <div key={ex.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-3">
                      <div className="flex items-center gap-3">
                        <Icon name={ex.status === 'success' ? 'CheckCircle' : ex.status === 'failed' ? 'XCircle' : 'PlayCircle'} className={`w-5 h-5 ${statusColor(ex.status)}`} />
                        <div>
                          <div className="text-sm font-medium">Execution #{ex.id}</div>
                          <div className="text-xs text-gray-500">{ex.start} · {ex.duration}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-400">{ex.rows} rows</span>
                        <span className={`text-xs ${statusColor(ex.status)}`}>{ex.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Metrics</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Success Rate</span>
                  <span className="font-medium">{pipeline.successRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total Runs</span>
                  <span className="font-medium">142</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Avg Duration</span>
                  <span className="font-medium">45s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Schedule</span>
                  <span className="font-medium text-xs">{pipeline.schedule}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Actions</h2>
              <div className="space-y-2">
                <button onClick={runPipeline} className="w-full px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition flex items-center justify-center gap-2"><Icon name="Play" className="w-4 h-4" /> Run Now</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition">Duplicate</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition">Export</button>
                <button className="w-full px-4 py-2 rounded-lg border border-red-500/50 text-red-400 hover:bg-red-500/10 transition">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PipelineDetail;