import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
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

const Workspaces = () => {
  const [workspaces, setWorkspaces] = useState([
    { id: 1, name: 'Production', desc: 'Live customer data flows', members: 12, pipelines: 8, color: '#10B981', role: 'Admin' },
    { id: 2, name: 'Staging', desc: 'Pre-prod testing environment', members: 5, pipelines: 4, color: '#F59E0B', role: 'Editor' },
    { id: 3, name: 'Dev Sandbox', desc: 'Experimentation zone', members: 3, pipelines: 2, color: '#EF4444', role: 'Viewer' }
  ]);
  const [view, setView] = useState('grid');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', desc: '', color: '#5E6AD2' });
  const [folders, setFolders] = useState([
    { id: 1, name: 'Analytics', open: true, children: [{ id: 11, name: 'Sales' }, { id: 12, name: 'Marketing' }] },
    { id: 2, name: 'CRM', open: false, children: [{ id: 21, name: 'HubSpot' }, { id: 22, name: 'Salesforce' }] }
  ]);

  const createWorkspace = () => {
    if (!form.name) return;
    // TODO: connect API endpoint /api/workspaces [POST]
    setWorkspaces([...workspaces, { ...form, id: Date.now(), members: 1, pipelines: 0, role: 'Admin' }]);
    setForm({ name: '', desc: '', color: '#5E6AD2' });
    setModal(false);
  };

  const toggleFolder = (id) => {
    setFolders(folders.map(f => f.id === id ? { ...f, open: !f.open } : f));
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Workspaces</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#1A1B23] rounded-lg p-1">
              <button onClick={() => setView('grid')} className={`px-3 py-1 rounded-md text-sm ${view === 'grid' ? 'bg-[#5E6AD2]' : 'hover:bg-gray-800'}`}>Grid</button>
              <button onClick={() => setView('list')} className={`px-3 py-1 rounded-md text-sm ${view === 'list' ? 'bg-[#5E6AD2]' : 'hover:bg-gray-800'}`}>List</button>
            </div>
            <button onClick={() => setModal(true)} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">New Workspace</button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {workspaces.map(w => (
                <div key={w.id} className="bg-[#1A1B23] rounded-2xl p-6 border border-gray-800 hover:border-[#5E6AD2] transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: w.color }}>{w.name[0]}</div>
                      <div>
                        <div className="font-semibold">{w.name}</div>
                        <div className="text-xs text-gray-400">{w.desc}</div>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-300">{w.role}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>{w.members} members</span>
                    <span>{w.pipelines} pipelines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex-1 px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 hover:border-[#5E6AD2] transition text-sm">Open</button>
                    <button className="px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 hover:border-[#5E6AD2] transition"><Icon name="Settings" className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Folder Structure</h2>
              <div className="space-y-2">
                {folders.map(f => (
                  <div key={f.id}>
                    <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-800 rounded-lg px-2 py-1" onClick={() => toggleFolder(f.id)}>
                      <Icon name={f.open ? 'ChevronDown' : 'ChevronRight'} className="w-4 h-4 text-gray-400" />
                      <Icon name="Folder" className="w-5 h-5 text-[#5E6AD2]" />
                      <span className="text-sm font-medium">{f.name}</span>
                    </div>
                    {f.open && (
                      <div className="ml-6 mt-1 space-y-1">
                        {f.children.map(c => (
                          <div key={c.id} className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-gray-800 cursor-pointer">
                            <Icon name="FileText" className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-300">{c.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Permissions</h2>
            <div className="space-y-4">
              <div>
                <div className="text-sm font-medium mb-2">Admin</div>
                <div className="flex items-center gap-2">
                  <img src="https://image.pollinations.ai/prompt/avatar%20female%20business?width=32&height=32&nologo=true" alt="Alice" className="w-6 h-6 rounded-full" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/32x32/e2e8f0/64748b?text=A'; }} />
                  <span className="text-sm">Alice</span>
                </div>
              </div>
              <div>
                <div className="text-sm font-medium mb-2">Editor</div>
                <div className="flex items-center gap-2">
                  <img src="https://image.pollinations.ai/prompt/avatar%20male%20business?width=32&height=32&nologo=true" alt="Bob" className="w-6 h-6 rounded-full" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/32x32/e2e8f0/64748b?text=B'; }} />
                  <span className="text-sm">Bob</span>
                </div>
              </div>
              <div>
                <div className="text-sm font-medium mb-2">Viewer</div>
                <div className="flex items-center gap-2">
                  <img src="https://image.pollinations.ai/prompt/avatar%20neutral%20business?width=32&height=32&nologo=true" alt="Carol" className="w-6 h-6 rounded-full" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/32x32/e2e8f0/64748b?text=C'; }} />
                  <span className="text-sm">Carol</span>
                </div>
              </div>
              <button className="w-full px-3 py-2 rounded-lg border border-gray-700 text-sm hover:border-[#5E6AD2] transition">Manage Access</button>
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#1A1B23] rounded-2xl p-6 w-full max-w-md border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Create Workspace</h3>
              <button onClick={() => setModal(false)} className="text-gray-400 hover:text-white"><Icon name="X" className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none" placeholder="e.g. Marketing" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <input value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none" placeholder="Short description" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Color</label>
                <div className="flex gap-2">
                  {['#5E6AD2', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'].map(c => (
                    <button key={c} onClick={() => setForm({ ...form, color: c })} className={`w-8 h-8 rounded-lg border-2 ${form.color === c ? 'border-white' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 transition">Cancel</button>
                <button onClick={createWorkspace} className="flex-1 px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Create</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Workspaces;