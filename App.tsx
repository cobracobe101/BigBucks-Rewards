
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import OfferWall from './views/OfferWall';
import Auth from './views/Auth';
import { auth } from './services/authService';
import { User } from './types';

const PlaceholderView = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8">
    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-3xl mb-4">🏗️</div>
    <h2 className="text-2xl font-outfit font-bold text-gray-900 mb-2">{title}</h2>
    <p className="text-gray-500 max-w-sm">We're currently building this section to bring you the best rewards experience!</p>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const current = auth.getCurrentUser();
    setUser(current);
    setLoading(false);
  }, []);

  const handleAuthSuccess = () => {
    setUser(auth.getCurrentUser());
  };

  const handleLogout = () => {
    auth.logout();
    setUser(null);
  };

  if (loading) return null;

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <HashRouter>
      <Layout userBalance={user.balance} userName={user.name} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/offers" element={<OfferWall />} />
          <Route path="/store" element={<PlaceholderView title="Rewards Store" />} />
          <Route path="/history" element={<PlaceholderView title="Transaction History" />} />
          <Route path="/profile" element={<PlaceholderView title="User Profile" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
