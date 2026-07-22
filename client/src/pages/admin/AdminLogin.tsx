import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, Coffee, Key, Mail, Lock } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('admin@triobeans.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const success = await login(email, password);
    if (success) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid email or password. Use default admin@triobeans.com / admin123');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-aurora">
      <div className="w-full max-w-md bg-coffee-900 border border-gold-500/30 rounded-3xl p-8 shadow-2xl text-cream space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-coffee-950 mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-gradient-gold">Trio Beans CMS</h1>
          <p className="text-xs text-cream/60">Admin Management Portal • Surat, Gujarat</p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/20 border border-red-500/40 text-red-300 text-xs rounded-xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs text-cream/70 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-cream/70 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/40" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-coffee-950 border border-white/10 rounded-xl text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="p-3 bg-gold-500/10 border border-gold-500/20 rounded-xl text-[11px] text-gold-300">
            💡 <strong>Demo Credentials:</strong> admin@triobeans.com / admin123
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gold-500 text-coffee-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-gold-400 transition disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In To Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
