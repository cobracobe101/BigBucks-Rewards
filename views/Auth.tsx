
import React, { useState } from 'react';
import { auth } from '../services/authService';

interface AuthProps {
  onAuthSuccess: () => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        auth.login(formData.email, formData.password);
      } else {
        if (!formData.name) throw new Error("Name is required");
        auth.register(formData.name, formData.email, formData.password);
      }
      onAuthSuccess();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute center w-[30%] h-[30%] bg-yellow-400/5 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-400 rounded-3xl text-black font-black text-5xl mb-6 shadow-[0_0_30px_rgba(250,204,21,0.4)] transform rotate-3 hover:rotate-0 transition-transform">
            $
          </div>
          <h1 className="text-4xl font-outfit font-black text-white tracking-tighter neon-glow-green uppercase">BIG BUCKS</h1>
          <p className="text-emerald-500 font-bold tracking-[0.2em] mt-3 text-sm">LEVEL UP YOUR EARNINGS</p>
        </div>

        <div className="bg-gray-950/80 backdrop-blur-xl rounded-[2.5rem] p-10 border border-emerald-900/50 shadow-2xl">
          <div className="flex bg-black p-1.5 rounded-2xl mb-10 border border-emerald-900/30">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 font-black text-xs uppercase tracking-widest rounded-xl transition-all ${isLogin ? 'bg-emerald-600 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'text-emerald-800'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 font-black text-xs uppercase tracking-widest rounded-xl transition-all ${!isLogin ? 'bg-emerald-600 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'text-emerald-800'}`}
            >
              Join Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="group">
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-emerald-400 transition-colors">Handle / Name</label>
                <input 
                  type="text"
                  required
                  placeholder="USERNAME"
                  className="w-full px-5 py-4 rounded-2xl bg-black border border-emerald-900/50 text-emerald-100 placeholder:text-emerald-900 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold uppercase text-sm"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            )}
            
            <div className="group">
              <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-emerald-400 transition-colors">Secure Email</label>
              <input 
                type="email"
                required
                placeholder="EARNER@PROVIDER.COM"
                className="w-full px-5 py-4 rounded-2xl bg-black border border-emerald-900/50 text-emerald-100 placeholder:text-emerald-900 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold uppercase text-sm"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="group">
              <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-emerald-400 transition-colors">Access Code</label>
              <input 
                type="password"
                required
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl bg-black border border-emerald-900/50 text-emerald-100 placeholder:text-emerald-900 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold uppercase text-sm"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            {error && (
              <div className="bg-red-950/30 text-red-400 text-xs p-4 rounded-2xl border border-red-900/50 font-black uppercase tracking-widest text-center">
                SYSTEM ERROR: {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-2xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] disabled:opacity-50 mt-4 uppercase tracking-widest text-sm"
            >
              {loading ? 'INITIALIZING...' : (isLogin ? 'AUTHORIZE ACCESS' : 'CREATE PROFILE')}
            </button>
          </form>

          <p className="text-center text-emerald-900 text-[10px] font-bold mt-10 px-4 uppercase tracking-widest leading-relaxed">
            SECURED CONNECTION ESTABLISHED. ALL DATA ENCRYPTED.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
