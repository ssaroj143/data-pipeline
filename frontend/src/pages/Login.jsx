import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    setLoading(true);
    // TODO: connect API endpoint /api/auth/login [POST]
    setTimeout(() => {
      setLoading(false);
      window.location.href = '/dashboard';
    }, 1000);
  };

  const handleSSO = (provider) => {
    // TODO: implement SSO flow
    alert(`Redirecting to ${provider} SSO...`);
  };

  return (
    <div className="bg-[#050506] text-white min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#8B5CF6] mb-4">
            <Icon name="Zap" className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
          <p className="text-gray-400">Sign in to your DataFlow account</p>
        </div>

        <div className="bg-[#1A1B23] rounded-2xl p-8 border border-gray-800 shadow-lg">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Email address</label>
              <div className="relative">
                <Icon name="Mail" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none transition"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Icon name="Lock" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#0B0C10] border border-gray-700 focus:border-[#5E6AD2] outline-none transition"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm px-4 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2.5 rounded-xl bg-[#5E6AD2] text-white font-medium hover:bg-[#4A58C2] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-800" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#1A1B23] text-gray-400">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleSSO('Google')}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 hover:border-[#5E6AD2] transition"
            >
              <img src="https://image.pollinations.ai/prompt/google%20logo%20icon?width=24&height=24&nologo=true" alt="Google" className="w-5 h-5" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/24x24/e2e8f0/64748b?text=G'; }} />
              <span className="text-sm">Google</span>
            </button>
            <button
              onClick={() => handleSSO('Microsoft')}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 hover:border-[#5E6AD2] transition"
            >
              <img src="https://image.pollinations.ai/prompt/microsoft%20logo%20icon?width=24&height=24&nologo=true" alt="Microsoft" className="w-5 h-5" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/24x24/e2e8f0/64748b?text=M'; }} />
              <span className="text-sm">Microsoft</span>
            </button>
          </div>
        </div>

        <div className="text-center mt-6">
          <a href="/forgot-password" className="text-sm text-[#5E6AD2] hover:underline">Forgot your password?</a>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500">
          Don't have an account? <a href="/signup" className="text-[#5E6AD2] hover:underline">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;