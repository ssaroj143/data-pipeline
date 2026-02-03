import React, { useState, useRef } from 'react';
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

const PipelineBuilder = () => {
  const [components] = useState([
    { id: 'input', name: 'Input', icon: 'Database', color: '#10B981' },
    { id: 'filter', name: 'Filter', icon: 'Filter', color: '#F59E0B' },
    { id: 'join', name: 'Join', icon: 'GitMerge', color: '#8B5CF6' },
    { id: 'aggregate', name: 'Aggregate', icon: 'BarChart3', color: '#EF4444' },
    { id: 'output', name: 'Output', icon: 'Save', color: '#3B82F6' }
  ]);
  const [canvas, setCanvas] = useState([
    { id: 1, type: 'input', x: 100, y: 100, config: { table: 'users' } },
    { id: 2, type: 'filter', x: 300, y: 120, config: { condition: 'age > 18' } },
    { id: 3, type: 'output', x: 500, y: 110, config: { destination: 'warehouse' } }
  ]);
  const [selected, setSelected] = useState(null);
  const [code, setCode] = `SELECT * FROM users WHERE age > 18;`;
  const [preview, setPreview] = useState([
    { id: 1, name: 'Alice', age: 29, city: 'NYC' },
    { id: 2, name: 'Bob', age: 34, city: 'SF' }
  ]);
  const [dragging, setDragging] = useState(null);
  const canvasRef = useRef(null);

  const onDragStart = (e, comp) => {
    setDragging(comp);
  };

  const onDrop = (e) => {
    e.preventDefault();
    if (!dragging) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newNode = { id: Date.now(), type: dragging.id, x, y, config: {} };
    setCanvas([...canvas, newNode]);
    setDragging(null);
  };

  const updateConfig = (key, val) => {
    if (!selected) return;
    setCanvas(canvas.map(n => n.id === selected.id ? { ...n, config: { ...n.config, [key]: val } } : n));
    setSelected({ ...selected, config: { ...selected.config, [key]: val } });
  };

  const runPreview = () => {
    // TODO: connect API endpoint /api/preview [POST]
    alert('Preview updated!');
  };

  const savePipeline = () => {
    // TODO: connect API endpoint /api/pipelines [POST]
    alert('Pipeline saved!');
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <aside className="w-64 bg-[#1A1B23] border-r border-gray-800 p-4">
          <h2 className="text-sm font-semibold mb-3 text-gray-300">COMPONENTS</h2>
          <div className="space-y-2">
            {components.map(c => (
              <div
                key={c.id}
                draggable
                onDragStart={(e) => onDragStart(e, c)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 cursor-move hover:border-[#5E6AD2] transition"
              >
                <Icon name={c.icon} className="w-5 h-5" style={{ color: c.color }} />
                <span className="text-sm">{c.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2 text-gray-300">CONNECTIONS</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700">
                <span className="text-sm">Postgres</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-300">Live</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700">
                <span className="text-sm">Snowflake</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-300">Live</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col">
          <div className="flex-1 flex">
            <div className="flex-1 relative bg-[#0B0C10] border-r border-gray-800" onDrop={onDrop} onDragOver={(e) => e.preventDefault()} ref={canvasRef}>
              <div className="absolute top-4 left-4 flex gap-2">
                <button onClick={runPreview} className="px-3 py-1.5 rounded-lg bg-[#5E6AD2] text-white text-sm hover:bg-[#4A58C2] transition">Run</button>
                <button onClick={savePipeline} className="px-3 py-1.5 rounded-lg border border-gray-700 text-sm hover:border-[#5E6AD2] transition">Save</button>
              </div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="line" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#5E6AD2" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <path d="M180,120 C240,120 260,120 320,120" stroke="url(#line)" strokeWidth="2" fill="none" />
                <path d="M380,120 C440,120 460,120 520,120" stroke="url(#line)" strokeWidth="2" fill="none" />
              </svg>
              {canvas.map(node => {
                const comp = components.find(c => c.id === node.type);
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelected(node)}
                    className={`absolute w-32 h-20 rounded-xl border cursor-pointer flex flex-col items-center justify-center transition ${selected?.id === node.id ? 'border-[#5E6AD2] shadow-lg' : 'border-gray-700 bg-[#1A1B23]'}`}
                    style={{ left: node.x, top: node.y, borderColor: selected?.id === node.id ? '#5E6AD2' : comp.color }}
                  >
                    <Icon name={comp.icon} className="w-6 h-6 mb-1" style={{ color: comp.color }} />
                    <span className="text-xs">{comp.name}</span>
                  </div>
                );
              })}
            </div>

            <aside className="w-80 bg-[#1A1B23] p-4">
              <h2 className="text-sm font-semibold mb-3 text-gray-300">PROPERTIES</h2>
              {selected ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Type</label>
                    <div className="px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 text-sm">{components.find(c => c.id === selected.type)?.name}</div>
                  </div>
                  {selected.type === 'input' && (
                    <div>
                      <label className="block text-xs font-medium mb-1">Table</label>
                      <input value={selected.config.table || ''} onChange={(e) => updateConfig('table', e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="users" />
                    </div>
                  )}
                  {selected.type === 'filter' && (
                    <div>
                      <label className="block text-xs font-medium mb-1">Condition</label>
                      <input value={selected.config.condition || ''} onChange={(e) => updateConfig('condition', e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="age > 18" />
                    </div>
                  )}
                  {selected.type === 'join' && (
                    <div>
                      <label className="block text-xs font-medium mb-1">Join Key</label>
                      <input value={selected.config.key || ''} onChange={(e) => updateConfig('key', e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="user_id" />
                    </div>
                  )}
                  {selected.type === 'aggregate' && (
                    <div>
                      <label className="block text-xs font-medium mb-1">Group By</label>
                      <input value={selected.config.group || ''} onChange={(e) => updateConfig('group', e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="city" />
                    </div>
                  )}
                  {selected.type === 'output' && (
                    <div>
                      <label className="block text-xs font-medium mb-1">Destination</label>
                      <select value={selected.config.destination || ''} onChange={(e) => updateConfig('destination', e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                        <option value="warehouse">Warehouse</option>
                        <option value="s3">S3</option>
                        <option value="api">API</option>
                      </select>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-sm text-gray-400">Select a node to edit</div>
              )}
            </aside>
          </div>

          <div className="h-64 bg-[#1A1B23] border-t border-gray-800 flex">
            <div className="w-1/2 border-r border-gray-800 p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-300">SQL</h3>
                <button onClick={runPreview} className="px-3 py-1 rounded-lg bg-[#5E6AD2] text-white text-xs hover:bg-[#4A58C2] transition">Run</button>
              </div>
              <textarea value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-40 px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 font-mono text-xs resize-none focus:border-[#5E6AD2] outline-none" />
            </div>
            <div className="w-1/2 p-4">
              <h3 className="text-sm font-semibold mb-2 text-gray-300">Preview</h3>
              <div className="overflow-auto h-40 rounded-lg bg-[#0B0C10] border border-gray-800">
                <table className="w-full text-xs">
                  <thead className="border-b border-gray-800">
                    <tr>
                      <th className="px-3 py-2 text-left">ID</th>
                      <th className="px-3 py-2 text-left">Name</th>
                      <th className="px-3 py-2 text-left">Age</th>
                      <th className="px-3 py-2 text-left">City</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map(p => (
                      <tr key={p.id} className="border-b border-gray-800">
                        <td className="px-3 py-2">{p.id}</td>
                        <td className="px-3 py-2">{p.name}</td>
                        <td className="px-3 py-2">{p.age}</td>
                        <td className="px-3 py-2">{p.city}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PipelineBuilder;