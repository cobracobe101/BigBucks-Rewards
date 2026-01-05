
import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Offer, User } from '../types';
import { getAIPersonalization } from '../services/geminiService';

const data = [
  { name: 'Mon', earned: 400 },
  { name: 'Tue', earned: 300 },
  { name: 'Wed', earned: 200 },
  { name: 'Thu', earned: 278 },
  { name: 'Fri', earned: 189 },
  { name: 'Sat', earned: 239 },
  { name: 'Sun', earned: 349 },
];

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [featuredOffers, setFeaturedOffers] = useState<Offer[]>([
    {
      id: 'f1',
      title: 'RAID: Shadow Legends',
      description: 'Reach Level 40 within 14 days to earn massive bucks.',
      reward: 15000,
      provider: 'Internal',
      category: 'Game',
      difficulty: 'Hard',
      imageUrl: 'https://picsum.photos/seed/raid/400/200'
    },
    {
      id: 'f2',
      title: 'Disney+ Subscription',
      description: 'Sign up for a monthly plan and get cashback.',
      reward: 5000,
      provider: 'Internal',
      category: 'Signup',
      difficulty: 'Easy',
      imageUrl: 'https://picsum.photos/seed/disney/400/200'
    }
  ]);

  const [aiRecs, setAiRecs] = useState<any[]>([]);

  useEffect(() => {
    const fetchAI = async () => {
      const recs = await getAIPersonalization(user.name, featuredOffers);
      setAiRecs(recs.recommendations || []);
    };
    fetchAI();
  }, [user.name, featuredOffers]);

  return (
    <div className="space-y-8 animate-fadeIn text-emerald-400">
      {/* Hero Welcome - Green/Blue Gradient */}
      <section className="bg-gradient-to-br from-emerald-900/80 to-blue-900/80 rounded-3xl p-8 border border-emerald-500/30 relative overflow-hidden shadow-2xl shadow-emerald-900/20">
        <div className="relative z-10">
          <h2 className="text-4xl font-outfit font-bold mb-2 text-white neon-glow-green">Welcome Back, {user.name.split(' ')[0]}! 🚀</h2>
          <p className="text-emerald-300 max-w-md text-lg">Your current rank: <span className="font-bold text-yellow-400 underline decoration-yellow-400/30 underline-offset-4">{user.rank}</span></p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-400 text-black px-8 py-3 rounded-xl font-black transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              START EARNING NOW
            </button>
            <button className="bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/50 text-blue-400 px-8 py-3 rounded-xl font-bold transition-all">
              Withdraw Rewards
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full -ml-32 -mb-32 blur-[80px]"></div>
      </section>

      {/* Stats Grid - Ladder Green Text */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-950 p-6 rounded-2xl border border-emerald-900/50 shadow-lg">
          <p className="text-emerald-800 text-xs font-bold uppercase tracking-widest mb-2">Available Balance</p>
          <p className="text-4xl font-outfit font-black text-yellow-400 tracking-tight">{user.balance.toLocaleString()}</p>
          <div className="mt-3 text-emerald-600 text-[10px] font-bold uppercase border-t border-emerald-900/30 pt-2">
            Big Bucks Coins
          </div>
        </div>
        <div className="bg-gray-950 p-6 rounded-2xl border border-blue-900/50 shadow-lg">
          <p className="text-blue-800 text-xs font-bold uppercase tracking-widest mb-2">Total Accumulated</p>
          <p className="text-4xl font-outfit font-black text-blue-400 tracking-tight">{user.totalEarned.toLocaleString()}</p>
          <div className="mt-3 text-blue-600 text-[10px] font-bold uppercase border-t border-blue-900/30 pt-2">
            Lifetime Rewards
          </div>
        </div>
        <div className="bg-gray-950 p-6 rounded-2xl border border-yellow-900/50 shadow-lg">
          <p className="text-yellow-800 text-xs font-bold uppercase tracking-widest mb-2">Status Level</p>
          <p className="text-4xl font-outfit font-black text-emerald-500 tracking-tight">{user.rank}</p>
          <div className="mt-3 text-emerald-600 text-[10px] font-bold uppercase border-t border-yellow-900/30 pt-2">
            Level 14 Earner
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-gray-950 p-6 rounded-3xl border border-emerald-900/50 shadow-xl">
          <h3 className="text-xl font-black text-emerald-500 mb-8 font-outfit uppercase tracking-tighter">Earnings Ladder</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#064e3b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#065f46', fontSize: 12, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#065f46', fontSize: 12, fontWeight: 'bold'}} />
                <Tooltip 
                  cursor={{fill: 'rgba(16, 185, 129, 0.05)'}}
                  contentStyle={{ backgroundColor: '#000', borderRadius: '12px', border: '1px solid #065f46', color: '#10b981' }}
                  itemStyle={{ color: '#fbbf24' }}
                />
                <Bar dataKey="earned" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#10b981' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Sidebar */}
        <div className="bg-gradient-to-b from-gray-900 to-black p-6 rounded-3xl border border-emerald-900/50 shadow-xl flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-xl shadow-[0_0_15px_rgba(59,130,246,0.3)]">🤖</div>
            <h3 className="text-lg font-black text-emerald-400 font-outfit uppercase tracking-widest">Bot Insight</h3>
          </div>
          <div className="space-y-4 flex-1">
            {aiRecs.length > 0 ? aiRecs.map((rec: any, idx: number) => {
              const offer = featuredOffers.find(o => o.id === rec.offerId);
              return (
                <div key={idx} className="bg-black/50 p-4 rounded-2xl border border-emerald-800/30 hover:border-emerald-500/50 transition-all group">
                  <p className="text-[10px] font-black text-blue-400 mb-1 uppercase tracking-widest">Smart Pick</p>
                  <p className="text-sm font-bold text-emerald-200 mb-2 group-hover:text-yellow-400 transition-colors">{offer?.title}</p>
                  <p className="text-xs text-emerald-600/80 leading-relaxed italic border-l-2 border-emerald-900 pl-3">"{rec.aiReason}"</p>
                </div>
              );
            }) : (
              <div className="space-y-4">
                <div className="h-24 bg-emerald-950/20 rounded-2xl border border-emerald-900/30 animate-pulse"></div>
                <div className="h-24 bg-emerald-950/20 rounded-2xl border border-emerald-900/30 animate-pulse"></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Offers Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-outfit font-black text-emerald-500 uppercase tracking-tighter">Gold Mine Offers</h3>
          <button className="text-yellow-500 font-black text-sm uppercase tracking-widest hover:text-yellow-400 hover:underline underline-offset-4">Browse All →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredOffers.map(offer => (
            <div key={offer.id} className="bg-gray-950 rounded-3xl overflow-hidden border border-emerald-900/50 shadow-2xl group hover:border-emerald-500/50 transition-all">
              <div className="h-48 overflow-hidden relative">
                <img src={offer.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" alt={offer.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-1.5 rounded-full font-black text-sm shadow-xl">
                  +{offer.reward.toLocaleString()} BUCKS
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-950/50 text-blue-400 text-[10px] font-black uppercase rounded-lg border border-blue-900/50 tracking-widest">{offer.category}</span>
                  <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-lg border tracking-widest ${
                    offer.difficulty === 'Easy' ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900/50' : 
                    offer.difficulty === 'Medium' ? 'bg-orange-950/50 text-orange-400 border-orange-900/50' : 'bg-red-950/50 text-red-400 border-red-900/50'
                  }`}>
                    {offer.difficulty}
                  </span>
                </div>
                <h4 className="text-2xl font-black text-emerald-100 mb-3 group-hover:text-yellow-400 transition-colors tracking-tight">{offer.title}</h4>
                <p className="text-emerald-700 text-sm leading-relaxed mb-6 font-medium">{offer.description}</p>
                <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-black py-4 rounded-2xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.15)] uppercase tracking-widest">
                  Claim Your Reward
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
