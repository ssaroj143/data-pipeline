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
          {[
            { path: '/', name: 'Home' },
            { path: '/dashboard', name: 'Dashboard' },
            { path: '/workspaces', name: 'Workspaces' },
            { path: '/bi-connections', name: 'BI Connections' }
          ].map(item => (
            <a key={item.path} href={item.path} className="hover:text-white transition">{item.name}</a>
          ))}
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

const BIConnections = () => {
  const [connections, setConnections] = useState([
    { id: 1, name: 'Looker Studio', type: 'looker', status: 'connected', lastSync: '5 min ago', datasets: 3, url: 'https://looker.example.com', username: 'admin', scope: 'global' },
    { id: 2, name: 'Tableau Online', type: 'tableau', status: 'error', lastSync: '1 hour ago', datasets: 0, url: '', username: '', scope: 'workspace' },
    { id: 3, name: 'Power BI', type: 'powerbi', status: 'connected', lastSync: '10 min ago', datasets: 5, url: 'https://powerbi.example.com', username: 'user@corp.com', scope: 'workspace' },
    { id: 4, name: 'Metabase', type: 'metabase', status: 'connected', lastSync: '2 min ago', datasets: 2, url: 'https://metabase.example.com', username: 'metabase_admin', scope: 'global' }
  ]);
  const [modal, setModal] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', type: 'looker', url: '', username: '', password: '', token: '', scope: 'workspace' });
  const [testResult, setTestResult] = useState(null);
  const [publishing, setPublishing] = useState({ auto: true, datasets: ['Sales', 'Orders'] });
  const [credentials, setCredentials] = useState({ show: false, manage: false });

  const typeIcons = {
    looker: 'BarChart3',
    tableau: 'PieChart',
    powerbi: 'Graph',
    metabase: 'TrendingUp'
  };

  const createConnection = () => {
    // TODO: connect API endpoint /api/bi-connections [POST]
    setConnections([...connections, { ...form, id: Date.now(), status: 'connected', lastSync: 'Never', datasets: 0 }]);
    setForm({ name: '', type: 'looker', url: '', username: '', password: '', token: '', scope: 'workspace' });
    setStep(1);
    setModal(false);
  };

  const testConnection = async () => {
    // TODO: connect API endpoint /api/bi-connections/test [POST]
    setTestResult({ success: Math.random() > 0.3, message: Math.random() > 0.3 ? 'Connection successful' : 'Invalid credentials' });
  };

  const syncConnection = (id) => {
    setConnections(connections.map(c => c.id === id ? { ...c, lastSync: 'Just now' } : c));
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
          <h1 className="text-3xl font-bold">BI Connections</h1>
          <button onClick={() => setModal(true)} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">New Connection</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">BI Connections</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {connections.map(c => (
                  <div key={c.id} className="rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Icon name={typeIcons[c.type]} className={`w-6 h-6 ${statusColor(c.status)}`} />
                        <span className="font-medium">{c.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${c.status === 'connected' ? 'bg-green-500/20 text-green-300' : c.status === 'error' ? 'bg-red-500/20 text-red-300' : 'bg-gray-700 text-gray-300'}`}>{c.status}</span>
                    </div>
                    <div className="text-xs text-gray-400 mb-3">Last sync: {c.lastSync}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{c.datasets} datasets</span>
                      <button onClick={() => syncConnection(c.id)} className="px-3 py-1 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition text-xs">Sync</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Publishing Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Auto-publish new datasets</span>
                  <button onClick={() => setPublishing({ ...publishing, auto: !publishing.auto })} className={`w-10 h-6 rounded-full transition ${publishing.auto ? 'bg-[#5E6AD2]' : 'bg-gray-700'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transition ${publishing.auto ? 'translate-x-5' : 'translate-x-1'}`} />
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2">Datasets to publish</label>
                  <div className="space-y-2">
                    {['Sales', 'Orders', 'Customers', 'Analytics'].map(d => (
                      <label key={d} className="flex items-center gap-2">
                        <input type="checkbox" checked={publishing.datasets.includes(d)} onChange={(e) => setPublishing({ ...publishing, datasets: e.target.checked ? [...publishing.datasets, d] : publishing.datasets.filter(ds => ds !== d) })} className="rounded" />
                        <span className="text-sm">{d}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Save Settings</button>
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Sync Status</h2>
              <div className="space-y-3">
                {connections.map(c => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-3">
                    <div className="flex items-center gap-3">
                      <Icon name={typeIcons[c.type]} className={`w-5 h-5 ${statusColor(c.status)}`} />
                      <div>
                        <div className="text-sm font-medium">{c.name}</div>
                        <div className="text-xs text-gray-400">{c.lastSync}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">{c.datasets} datasets</span>
                      <div className={`w-2 h-2 rounded-full ${c.status === 'connected' ? 'bg-green-400' : c.status === 'error' ? 'bg-red-400' : 'bg-gray-500'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Connection Wizard</h2>
              <div className="flex items-center justify-between mb-4">
                {['Type', 'Auth', 'Review'].map((s, i) => (
                  <div key={s} className={`text-xs px-3 py-1 rounded-full ${step > i + 1 ? 'bg-green-500/20 text-green-300' : step === i + 1 ? 'bg-[#5E6AD2]/20 text-[#5E6AD2]' : 'bg-gray-800 text-gray-400'}`}>{s}</div>
                ))}
              </div>
              <div className="space-y-4">
                {step === 1 && (
                  <>
                    <div>
                      <label className="block text-xs font-medium mb-1">BI Tool</label>
                      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                        <option value="looker">Looker Studio</option>
                        <option value="tableau">Tableau</option>
                        <option value="powerbi">Power BI</option>
                        <option value="metabase">Metabase</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Connection Name</label>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="e.g. Marketing Dashboards" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Server URL</label>
                      <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="https://looker.example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Scope</label>
                      <select value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                        <option value="workspace">Workspace</option>
                        <option value="global">Global</option>
                      </select>
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <div>
                      <label className="block text-xs font-medium mb-1">Username</label>
                      <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="user@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Password</label>
                      <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="••••••" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">API Token (optional)</label>
                      <input value={form.token} onChange={(e) => setForm({ ...form, token: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="Token" />
                    </div>
                  </>
                )}
                {step === 3 && (
                  <div className="text-sm text-gray-300 space-y-2">
                    <div className="flex justify-between"><span>Name:</span><span>{form.name}</span></div>
                    <div className="flex justify-between"><span>Type:</span><span>{form.type}</span></div>
                    <div className="flex justify-between"><span>URL:</span><span>{form.url}</span></div>
                    <div className="flex justify-between"><span>User:</span><span>{form.username}</span></div>
                    <div className="flex justify-between"><span>Scope:</span><span>{form.scope}</span></div>
                  </div>
                )}
                <div className="flex gap-2 pt-2">
                  {step > 1 && <button onClick={() => setStep(step - 1)} className="flex-1 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 transition">Back</button>}
                  {step < 3 ? (
                    <button onClick={() => setStep(step + 1)} className="flex-1 px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Next</button>
                  ) : (
                    <button onClick={createConnection} className="flex-1 px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Create</button>
                  )}
                </div>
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
              <button onClick={testConnection} className="mt-3 w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition">Test Connection</button>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Credentials Management</h2>
              <div className="space-y-3">
                <button onClick={() => setCredentials({ ...credentials, show: !credentials.show })} className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 hover:border-[#5E6AD2] transition">
                  <span className="text-sm">Show stored credentials</span>
                  <Icon name={credentials.show ? 'EyeOff' : 'Eye'} className="w-4 h-4 text-gray-400" />
                </button>
                {credentials.show && (
                  <div className="rounded-lg bg-[#0B0C10] border border-gray-700 p-3 text-xs text-gray-300">
                    <div>Username: ••••••••</div>
                    <div>Password: ••••••••</div>
                    <div>Token: ••••••••</div>
                  </div>
                )}
                <button onClick={() => setCredentials({ ...credentials, manage: !credentials.manage })} className="w-full px-3 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition text-sm">Rotate Credentials</button>
                {credentials.manage && (
                  <div className="text-xs text-gray-400">Credentials rotation scheduled for next maintenance window.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#1A1B23] rounded-2xl p-6 w-full max-w-md border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">New BI Connection</h3>
              <button onClick={() => setModal(false)} className="text-gray-400 hover:text-white"><Icon name="X" className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="Connection name" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                  <option value="looker">Looker Studio</option>
                  <option value="tableau">Tableau</option>
                  <option value="powerbi">Power BI</option>
                  <option value="metabase">Metabase</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 transition">Cancel</button>
                <button onClick={() => { setStep(1); setModal(false); }} className="flex-1 px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Create</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BIConnections;