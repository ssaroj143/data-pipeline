import React, { useState } from 'react';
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
          <a href="/connections" className="hover:text-white transition">Connections</a>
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

const Connections = () => {
  const [connections, setConnections] = useState([
    { id: 1, name: 'Prod Postgres', type: 'postgres', status: 'connected', scope: 'global', lastTest: '2 min ago' },
    { id: 2, name: 'Snowflake WH', type: 'snowflake', status: 'connected', scope: 'workspace', lastTest: '1 hour ago' },
    { id: 3, name: 'S3 Bucket', type: 's3', status: 'error', scope: 'workspace', lastTest: '3 hours ago' },
    { id: 4, name: 'HubSpot CRM', type: 'hubspot', status: 'connected', scope: 'global', lastTest: '30 min ago' }
  ]);
  const [modal, setModal] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', type: 'postgres', host: '', port: '', user: '', pass: '', db: '' });
  const [testResult, setTestResult] = useState(null);
  const [scope, setScope] = useState('workspace');

  const typeIcons = {
    postgres: 'Database',
    snowflake: 'Cloud',
    s3: 'Folder',
    hubspot: 'Users'
  };

  const createConnection = () => {
    // TODO: connect API endpoint /api/connections [POST]
    setConnections([...connections, { ...form, id: Date.now(), status: 'unknown', scope, lastTest: 'Never' }]);
    setForm({ name: '', type: 'postgres', host: '', port: '', user: '', pass: '', db: '' });
    setStep(1);
    setModal(false);
  };

  const testConnection = async () => {
    // TODO: connect API endpoint /api/connections/test [POST]
    setTestResult({ success: Math.random() > 0.3, message: Math.random() > 0.3 ? 'Connection successful' : 'Authentication failed' });
  };

  const statusColor = (s) => {
    switch (s) {
      case 'connected': return 'text-green-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Connections</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#1A1B23] rounded-lg p-1">
              <button onClick={() => setScope('workspace')} className={`px-3 py-1 rounded-md text-sm ${scope === 'workspace' ? 'bg-[#5E6AD2]' : 'hover:bg-gray-800'}`}>Workspace</button>
              <button onClick={() => setScope('global')} className={`px-3 py-1 rounded-md text-sm ${scope === 'global' ? 'bg-[#5E6AD2]' : 'hover:bg-gray-800'}`}>Global</button>
            </div>
            <button onClick={() => setModal(true)} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">New Connection</button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Connection List</h2>
              <div className="space-y-3">
                {connections.filter(c => scope === 'all' || c.scope === scope).map(c => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                    <div className="flex items-center gap-3">
                      <Icon name={typeIcons[c.type]} className={`w-5 h-5 ${statusColor(c.status)}`} />
                      <div>
                        <div className="font-medium">{c.name}</div>
                        <div className="text-xs text-gray-400">{c.type} · {c.scope} · Last test: {c.lastTest}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${c.status === 'connected' ? 'bg-green-500/20 text-green-300' : c.status === 'error' ? 'bg-red-500/20 text-red-300' : 'bg-gray-700 text-gray-300'}`}>{c.status}</span>
                      <button className="p-2 rounded-lg hover:bg-gray-800 transition"><Icon name="Settings" className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Test Results</h2>
              {testResult ? (
                <div className={`rounded-xl border p-4 ${testResult.success ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10'}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon name={testResult.success ? 'CheckCircle' : 'XCircle'} className={`w-5 h-5 ${testResult.success ? 'text-green-400' : 'text-red-400'}`} />
                    <span className="font-medium">{testResult.success ? 'Connection successful' : 'Connection failed'}</span>
                  </div>
                  <div className="text-sm text-gray-300">{testResult.message}</div>
                </div>
              ) : (
                <div className="text-sm text-gray-400">Run a test to see results here</div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Setup Wizard</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Step 1: Basic Info</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="Connection name" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                    <option value="postgres">PostgreSQL</option>
                    <option value="snowflake">Snowflake</option>
                    <option value="s3">Amazon S3</option>
                    <option value="hubspot">HubSpot</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Host</label>
                  <input value={form.host} onChange={(e) => setForm({ ...form, host: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="localhost" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium mb-1">Port</label>
                    <input value={form.port} onChange={(e) => setForm({ ...form, port: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="5432" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Database</label>
                    <input value={form.db} onChange={(e) => setForm({ ...form, db: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="mydb" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium mb-1">User</label>
                    <input value={form.user} onChange={(e) => setForm({ ...form, user: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="user" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Password</label>
                    <input type="password" value={form.pass} onChange={(e) => setForm({ ...form, pass: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="••••••" />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={testConnection} className="flex-1 px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition">Test</button>
                  <button onClick={createConnection} className="flex-1 px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Save</button>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Plus" className="w-4 h-4" /> New Connection</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="RefreshCw" className="w-4 h-4" /> Test All</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Download" className="w-4 h-4" /> Export Configs</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connections;