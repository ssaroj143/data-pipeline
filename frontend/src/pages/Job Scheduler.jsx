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
          <a href="/jobs" className="hover:text-white transition">Jobs</a>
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

const JobScheduler = () => {
  const [jobs, setJobs] = useState([
    { id: 1, name: 'Daily CRM Sync', pipeline: 'CRM Sync', schedule: '0 9 * * *', next: 'Tomorrow 9:00 AM', status: 'active', lastStatus: 'success' },
    { id: 2, name: 'Hourly Orders', pipeline: 'ETL Orders', schedule: '0 * * * *', next: 'In 45 min', status: 'active', lastStatus: 'success' },
    { id: 3, name: 'Weekly Reports', pipeline: 'Analytics Export', schedule: '0 10 * * 1', next: 'Monday 10:00 AM', status: 'paused', lastStatus: 'failed' }
  ]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', pipeline: '', cron: '0 9 * * *' });
  const [cronPreview, setCronPreview] = useState(['At 09:00 AM', 'Every day']);
  const [view, setView] = useState('list');
  const [calendar] = useState([
    { date: '2025-06-01', jobs: ['CRM Sync', 'Orders'] },
    { date: '2025-06-02', jobs: ['Orders'] },
    { date: '2025-06-03', jobs: ['CRM Sync', 'Orders', 'Reports'] }
  ]);

  const createJob = () => {
    if (!form.name || !form.pipeline) return;
    // TODO: connect API endpoint /api/jobs [POST]
    setJobs([...jobs, { ...form, id: Date.now(), next: 'Tomorrow 9:00 AM', status: 'active', lastStatus: 'success' }]);
    setForm({ name: '', pipeline: '', cron: '0 9 * * *' });
    setModal(false);
  };

  const toggleJob = (id) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, status: j.status === 'active' ? 'paused' : 'active' } : j));
  };

  const parseCron = (expr) => {
    const parts = expr.split(' ');
    const mins = parts[0];
    const hours = parts[1];
    const days = parts[2];
    const months = parts[3];
    const weekdays = parts[4];
    const lines = [];
    if (mins === '0' && hours !== '*') lines.push(`At ${hours}:00`);
    if (days === '*' && weekdays === '*') lines.push('Every day');
    if (weekdays !== '*') lines.push(`On ${weekdays.replace('1', 'Mon').replace('2', 'Tue').replace('3', 'Wed').replace('4', 'Thu').replace('5', 'Fri').replace('6', 'Sat').replace('0', 'Sun')}`);
    setCronPreview(lines);
  };

  React.useEffect(() => {
    parseCron(form.cron);
  }, [form.cron]);

  return (
    <div className="bg-[#050506] text-white min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Job Scheduler</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#1A1B23] rounded-lg p-1">
              <button onClick={() => setView('list')} className={`px-3 py-1 rounded-md text-sm ${view === 'list' ? 'bg-[#5E6AD2]' : 'hover:bg-gray-800'}`}>List</button>
              <button onClick={() => setView('calendar')} className={`px-3 py-1 rounded-md text-sm ${view === 'calendar' ? 'bg-[#5E6AD2]' : 'hover:bg-gray-800'}`}>Calendar</button>
            </div>
            <button onClick={() => setModal(true)} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">New Job</button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {view === 'list' ? (
              <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
                <h2 className="text-lg font-semibold mb-4">Scheduled Jobs</h2>
                <div className="space-y-3">
                  {jobs.map(j => (
                    <div key={j.id} className="flex items-center justify-between rounded-xl border border-gray-800 bg-[#0B0C10] p-4">
                      <div className="flex items-center gap-3">
                        <Icon name={j.lastStatus === 'success' ? 'CheckCircle' : j.lastStatus === 'failed' ? 'XCircle' : 'Circle'} className={`w-5 h-5 ${j.lastStatus === 'success' ? 'text-green-400' : j.lastStatus === 'failed' ? 'text-red-400' : 'text-gray-400'}`} />
                        <div>
                          <div className="font-medium">{j.name}</div>
                          <div className="text-xs text-gray-400">{j.pipeline} · {j.schedule}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-xs text-gray-400">Next</div>
                          <div className="text-sm">{j.next}</div>
                        </div>
                        <button onClick={() => toggleJob(j.id)} className={`px-3 py-1 rounded-lg text-xs ${j.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-700 text-gray-300'}`}>{j.status}</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
                <h2 className="text-lg font-semibold mb-4">Execution Calendar</h2>
                <div className="grid grid-cols-7 gap-2 text-xs text-gray-400 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 2;
                    const dateStr = `2025-06-${String(day).padStart(2, '0')}`;
                    const dayJobs = calendar.find(c => c.date === dateStr)?.jobs || [];
                    return (
                      <div key={i} className={`h-16 rounded-lg border border-gray-800 p-1 ${day < 1 || day > 30 ? 'opacity-30' : 'bg-[#0B0C10]'}`}>
                        {day > 0 && day <= 30 && (
                          <>
                            <div className="text-xs mb-1">{day}</div>
                            {dayJobs.slice(0, 2).map((j, idx) => (
                              <div key={idx} className="text-[10px] px-1 py-0.5 rounded bg-[#5E6AD2]/20 text-[#5E6AD2] truncate">{j}</div>
                            ))}
                            {dayJobs.length > 2 && <div className="text-[10px] text-gray-400">+{dayJobs.length - 2}</div>}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Create Schedule</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="e.g. Daily CRM Sync" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Pipeline</label>
                  <select value={form.pipeline} onChange={(e) => setForm({ ...form, pipeline: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                    <option value="">Select pipeline</option>
                    <option>CRM Sync</option>
                    <option>ETL Orders</option>
                    <option>Analytics Export</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Cron Expression</label>
                  <input value={form.cron} onChange={(e) => setForm({ ...form, cron: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm font-mono" placeholder="0 9 * * *" />
                  <div className="mt-2 text-xs text-gray-400">{cronPreview.map((l, i) => <div key={i}>{l}</div>)}</div>
                </div>
                <button onClick={createJob} className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Create Job</button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Performance</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Success Rate</span>
                    <span className="font-medium">94%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div className="h-2 rounded-full bg-green-400" style={{ width: '94%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Avg Duration</span>
                    <span className="font-medium">42s</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div className="h-2 rounded-full bg-[#5E6AD2]" style={{ width: '70%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-400">Total Executions</span>
                    <span className="font-medium">1,247</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Plus" className="w-4 h-4" /> New Job</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="Clock" className="w-4 h-4" /> Bulk Edit</button>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-700 hover:border-[#5E6AD2] transition flex items-center justify-center gap-2"><Icon name="BarChart3" className="w-4 h-4" /> View Reports</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#1A1B23] rounded-2xl p-6 w-full max-w-md border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">New Scheduled Job</h3>
              <button onClick={() => setModal(false)} className="text-gray-400 hover:text-white"><Icon name="X" className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm" placeholder="Job name" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Pipeline</label>
                <select value={form.pipeline} onChange={(e) => setForm({ ...form, pipeline: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm">
                  <option value="">Select pipeline</option>
                  <option>CRM Sync</option>
                  <option>ETL Orders</option>
                  <option>Analytics Export</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Cron Expression</label>
                <input value={form.cron} onChange={(e) => setForm({ ...form, cron: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none text-sm font-mono" />
                <div className="mt-2 text-xs text-gray-400">{cronPreview.map((l, i) => <div key={i}>{l}</div>)}</div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 transition">Cancel</button>
                <button onClick={createJob} className="flex-1 px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Create</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobScheduler;