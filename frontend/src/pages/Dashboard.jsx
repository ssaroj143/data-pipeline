import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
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
          <a href="#pipelines" className="hover:text-white transition">Pipelines</a>
          <a href="#jobs" className="hover:text-white transition">Jobs</a>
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

const Dashboard = () => {
  const [workspaces, setWorkspaces] = useState([
    { id: 1, name: 'Production', color: '#10B981' },
    { id: 2, name: 'Staging', color: '#F59E0B' },
    { id: 3, name: 'Dev Sandbox', color: '#EF4444' }
  ]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(workspaces[0]);
  const [pipelines, setPipelines] = useState([
    { id: 1, name: 'CRM Sync', status: 'running', lastRun: '2 min ago', runs: 142, successRate: 98 },
    { id: 2, name: 'ETL Orders', status: 'idle', lastRun: '1 hour ago', runs: 89, successRate: 95 },
    { id: 3, name: 'Analytics Export', status: 'failed', lastRun: '3 hours ago', runs: 12, successRate: 75 },
    { id: 4, name: 'Webhook Relay', status: 'running', lastRun: '5 min ago', runs: 523, successRate: 99 }
  ]);
  const [jobs, setJobs] = useState([
    { id: 1, pipeline: 'CRM Sync', status: 'success', start: '10:02', duration: '45s' },
    { id: 2, pipeline: 'ETL Orders', status: 'running', start: '10:05', duration: '12s' },
    { id: 3, pipeline: 'Analytics Export', status: 'failed', start: '09:45', duration: '2m 10s' },
    { id: 4, pipeline: 'Webhook Relay', status: 'success', start: '09:30', duration: '5s' }
  ]);
  const [activities, setActivities] = useState([
    { id: 1, user: 'Alice', action: 'created pipeline', target: 'CRM Sync', time: '5 min ago' },
    { id: 2, user: 'Bob', action: 'executed job', target: 'ETL Orders', time: '12 min ago' },
    { id: 3, user: 'You', action: 'updated workspace', target: 'Production', time: '1 hour ago' },
    { id: 4, user: 'System', action: 'scheduled job', target: 'Analytics Export', time: '2 hours ago' }
  ]);

  const createWorkspace = () => {
    const name = prompt('New workspace name:');
    if (name) {
      // TODO: connect API endpoint /api/workspaces [POST]
      setWorkspaces([...workspaces, { id: Date.now(), name, color: '#8B5CF6' }]);
    }
  };

  const createPipeline = () => {
    const name = prompt('Pipeline name:');
    if (name) {
      // TODO: connect API endpoint /api/pipelines [POST]
      setPipelines([...pipelines, { id: Date.now(), name, status: 'idle', lastRun: 'Never', runs: 0, successRate: 100 }]);
    }
  };

  const executePipeline = (id) => {
    // TODO: connect API endpoint /api/pipelines/:id/execute [POST]
    setPipelines(pipelines.map(p => p.id === id ? { ...p, status: 'running', lastRun: 'Just now' } : p));
    const newJob = { id: Date.now(), pipeline: pipelines.find(p => p.id === id).name, status: 'running', start: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), duration: '0s' };
    setJobs([newJob, ...jobs]);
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
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <div className="relative">
              <select
                value={selectedWorkspace.id}
                onChange={(e) => setSelectedWorkspace(workspaces.find(w => w.id === parseInt(e.target.value)))}
                className="bg-[#1A1B23] border border-gray-700 rounded-lg px-4 py-2 text-sm appearance-none cursor-pointer hover:border-[#5E6AD2] transition"
              >
                {workspaces.map(w => (
                  <option key={w.id} value={w.id}>{w.name}</option>
                ))}
              </select>
              <Icon name="ChevronDown" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <button onClick={createWorkspace} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">New Workspace</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Pipelines</h2>
                <button onClick={createPipeline} className="px-3 py-1 rounded-lg border border-gray-700 text-sm hover:border-[#5E6AD2] hover:text-white transition">+ Add</button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {pipelines.map(p => (
                  <div key={p.id} className="bg-[#0B0C10] rounded-xl p-4 border border-gray-800 hover:border-[#5E6AD2] transition">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{p.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${p.status === 'running' ? 'bg-indigo-500/20 text-indigo-300' : p.status === 'failed' ? 'bg-red-500/20 text-red-300' : 'bg-gray-700 text-gray-300'}`}>{p.status}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                      <span>Last run: {p.lastRun}</span>
                      <span>{p.runs} runs</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Success rate: {p.successRate}%</span>
                      <button onClick={() => executePipeline(p.id)} className="px-3 py-1 rounded-lg bg-[#5E6AD2] text-white text-xs hover:bg-[#4A58C2] transition">Run</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Job Timeline</h2>
              <div className="space-y-3">
                {jobs.map(j => (
                  <div key={j.id} className="flex items-center justify-between bg-[#0B0C10] rounded-xl p-3 border border-gray-800">
                    <div className="flex items-center gap-3">
                      <Icon name={j.status === 'success' ? 'CheckCircle' : j.status === 'failed' ? 'XCircle' : 'PlayCircle'} className={`w-5 h-5 ${statusColor(j.status)}`} />
                      <div>
                        <div className="text-sm font-medium">{j.pipeline}</div>
                        <div className="text-xs text-gray-500">{j.start} · {j.duration}</div>
                      </div>
                    </div>
                    <span className={`text-xs ${statusColor(j.status)}`}>{j.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0C10] border border-gray-800 hover:border-[#5E6AD2] transition"><Icon name="PlusCircle" className="w-5 h-5 text-[#5E6AD2]" /><span>Create Pipeline</span></button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0C10] border border-gray-800 hover:border-[#5E6AD2] transition"><Icon name="Clock" className="w-5 h-5 text-[#5E6AD2]" /><span>Schedule Job</span></button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0C10] border border-gray-800 hover:border-[#5E6AD2] transition"><Icon name="BarChart3" className="w-5 h-5 text-[#5E6AD2]" /><span>View Metrics</span></button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B0C10] border border-gray-800 hover:border-[#5E6AD2] transition"><Icon name="Settings" className="w-5 h-5 text-[#5E6AD2]" /><span>Settings</span></button>
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {activities.map(a => (
                  <div key={a.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#5E6AD2] to-[#8B5CF6] flex items-center justify-center text-xs font-bold">{a.user[0]}</div>
                    <div className="flex-1">
                      <div className="text-sm"><span className="font-medium">{a.user}</span> {a.action} <span className="font-medium">{a.target}</span></div>
                      <div className="text-xs text-gray-500">{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;