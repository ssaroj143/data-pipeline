import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
          <Link to="/" className="hover:text-white transition">Home</Link>
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#how" className="hover:text-white transition">How It Works</a>
          <a href="#integrations" className="hover:text-white transition">Integrations</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-lg bg-transparent border border-[#5E6AD2] text-[#5E6AD2] hover:bg-[#5E6AD2] hover:text-white transition">Log In</button>
          <button className="px-4 py-2 rounded-lg bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition">Sign Up</button>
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

const AnimatedDataFlow = () => {
  const [nodes] = useState([{ id: 1, x: 10, y: 30 }, { id: 2, x: 50, y: 50 }, { id: 3, x: 90, y: 20 }]);
  return (
    <div className="relative w-full h-64 mt-8">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5E6AD2" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <path d="M10,30 C30,40 70,60 90,20" stroke="url(#grad)" strokeWidth="2" fill="none" className="animate-pulse" />
      </svg>
      {nodes.map(n => (
        <div key={n.id} className="absolute w-4 h-4 rounded-full bg-[#5E6AD2] shadow-lg" style={{ left: `${n.x}%`, top: `${n.y}%` }} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent" />
    </div>
  );
};

const Home = () => {
  const features = [
    { icon: 'Zap', title: 'Real-Time Sync', desc: 'Stream data instantly across all your tools.' },
    { icon: 'Shield', title: 'Enterprise Security', desc: 'SOC 2 Type II & GDPR compliant from day one.' },
    { icon: 'Code', title: 'No-Code Builder', desc: 'Drag-and-drop workflows in minutes.' },
    { icon: 'BarChart3', title: 'Advanced Analytics', desc: 'Built-in dashboards and alerting.' },
    { icon: 'Globe', title: 'Global Edge', desc: 'Deploy close to your users worldwide.' },
    { icon: 'Cpu', title: 'AI Powered', desc: 'Smart mapping and anomaly detection.' }
  ];
  const steps = [
    { step: 1, title: 'Connect', desc: 'Link your apps with pre-built connectors.' },
    { step: 2, title: 'Map', desc: 'Define how data flows between systems.' },
    { step: 3, title: 'Automate', desc: 'Set rules and triggers for hands-free ops.' },
    { step: 4, title: 'Monitor', desc: 'Watch real-time logs and performance metrics.' }
  ];
  const integrations = ['Salesforce', 'HubSpot', 'Slack', 'Notion', 'Airtable', 'Stripe', 'GitHub', 'Jira'];
  const [currentInt, setCurrentInt] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCurrentInt(prev => (prev + 1) % integrations.length), 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="bg-[#050506] text-white">
      <Header />
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent animate-slideUp">Connect Your Data. Automate Your World.</h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto animate-slideUp" style={{ animationDelay: '0.2s' }}>DataFlow unifies your SaaS stack with real-time, secure pipelines—no code required.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-slideUp" style={{ animationDelay: '0.4s' }}>
            <button className="px-6 py-3 rounded-2xl bg-[#5E6AD2] text-white hover:bg-[#4A58C2] transition transform hover:scale-105">Start Free Trial</button>
            <button className="px-6 py-3 rounded-2xl border border-gray-700 text-gray-300 hover:bg-gray-900 transition">View Demo</button>
          </div>
          <AnimatedDataFlow />
          <img
            src="https://image.pollinations.ai/prompt/modern%20dark%20coding%20workspace%20with%20glowing%20monitors?width=1920&height=1080&nologo=true"
            alt="Modern workspace"
            className="mt-8 rounded-2xl shadow-2xl w-full"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1920x1080/e2e8f0/64748b?text=Image+Unavailable';
            }}
          />
        </div>
      </section>
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Everything you need to scale</h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">Built for teams that demand reliability, speed, and flexibility.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map(f => (
              <div key={f.title} className="bg-[#1A1B23] rounded-2xl p-6 shadow-lg hover:shadow-indigo-500/20 transition">
                <Icon name={f.icon} className="w-8 h-8 text-[#5E6AD2] mb-4" />
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="how" className="py-24 px-6 bg-[#1A1B23]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map(s => (
              <div key={s.step} className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#5E6AD2] to-[#8B5CF6] flex items-center justify-center text-2xl font-bold mb-4">{s.step}</div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="integrations" className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Works with your stack</h2>
          <p className="text-gray-400 mb-12">200+ connectors ready to go.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((name, idx) => (
              <div key={name} className={`px-4 py-2 rounded-full border border-gray-800 text-sm transition-all ${idx === currentInt ? 'bg-[#5E6AD2] text-white scale-110' : 'text-gray-400'}`}>{name}</div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-6 bg-gradient-to-r from-[#5E6AD2] to-[#8B5CF6]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to automate?</h2>
          <p className="mb-8 text-lg">Start your 14-day free trial. No credit card required.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 rounded-2xl bg-white text-[#5E6AD2] hover:bg-gray-100 transition transform hover:scale-105">Get Started</button>
            <button className="px-6 py-3 rounded-2xl border border-white text-white hover:bg-white hover:text-[#5E6AD2] transition">Talk to Sales</button>
          </div>
        </div>
      </section>
      <Footer />
      <style jsx global>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp { animation: slideUp 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Home;