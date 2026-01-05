
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  userBalance: number;
  userName: string;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, userBalance, userName, onLogout }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Offer Wall', path: '/offers', icon: '💰' },
    { name: 'Rewards Store', path: '/store', icon: '🎁' },
    { name: 'Transactions', path: '/history', icon: '📝' },
    { name: 'Profile', path: '/profile', icon: '👤' },
  ];

  return (
    <div className="min-h-screen flex bg-black text-emerald-400">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-black border-r border-emerald-900/50 p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-yellow-400 w-10 h-10 rounded-xl flex items-center justify-center text-black font-bold text-2xl shadow-[0_0_15px_rgba(250,204,21,0.4)]">
            $
          </div>
          <h1 className="text-2xl font-outfit font-bold tracking-tight text-emerald-500 neon-glow-green">BIG BUCKS</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                  : 'hover:bg-emerald-950/50 text-emerald-700 hover:text-emerald-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-emerald-900/50">
          <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-2xl p-4">
            <p className="text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-1">Your Balance</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-outfit text-yellow-400">{userBalance.toLocaleString()}</span>
              <span className="text-emerald-600 text-sm font-bold">BUCKS</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-black">
        {/* Header */}
        <header className="bg-black/80 backdrop-blur-md border-b border-emerald-900/50 h-16 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-emerald-500"
            >
              ☰
            </button>
            <span className="font-outfit font-bold text-emerald-500">BIG BUCKS</span>
          </div>

          <div className="flex-1 md:flex-none"></div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-emerald-950/30 px-3 py-1.5 rounded-full border border-emerald-800">
              <span className="text-yellow-400 font-bold">{userBalance.toLocaleString()} BUCKS</span>
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2 group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-900/30 border-2 border-blue-500 overflow-hidden flex items-center justify-center text-blue-400 font-bold shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline font-medium text-emerald-500 group-hover:text-emerald-300 transition-colors">{userName}</span>
              </button>

              {isUserDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsUserDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-48 bg-gray-950 rounded-2xl shadow-2xl border border-emerald-900 z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b border-emerald-900/50 bg-black">
                      <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-widest">Account</p>
                      <p className="text-sm font-bold text-emerald-400 truncate">{userName}</p>
                    </div>
                    <button 
                      onClick={onLogout}
                      className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-950/30 font-bold transition-colors flex items-center gap-2"
                    >
                      <span>🚪</span> Log Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/90" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="fixed top-0 left-0 bottom-0 w-64 bg-black border-r border-emerald-900 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <span className="font-outfit font-bold text-emerald-500 text-xl">BIG BUCKS</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-emerald-500 text-2xl">✕</button>
            </div>
            <nav className="space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-emerald-400 text-lg py-2 border-b border-emerald-950/50"
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              ))}
              <button 
                onClick={onLogout}
                className="flex items-center gap-3 text-red-400 text-lg w-full text-left mt-8 pt-8 border-t border-emerald-900"
              >
                <span>🚪</span> Logout
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
