
import React, { useState } from 'react';
import { bitLabs } from '../services/bitLabsService';

const OfferWall: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'BitLabs' | 'Games' | 'Surveys'>('BitLabs');

  return (
    <div className="space-y-6 text-emerald-400">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h2 className="text-3xl font-outfit font-black text-emerald-500 uppercase tracking-tighter">Offer Vault</h2>
        <div className="flex gap-1 bg-gray-950 p-1.5 rounded-2xl border border-emerald-900/50">
          {(['BitLabs', 'Games', 'Surveys'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? 'bg-emerald-600 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                  : 'text-emerald-800 hover:text-emerald-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'BitLabs' ? (
        <div className="bg-gray-950 rounded-[2rem] overflow-hidden border border-emerald-900/50 shadow-2xl min-h-[800px] flex flex-col">
          {/* Header Info for the Iframe */}
          <div className="p-8 border-b border-emerald-900/50 bg-black flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-900/30 border border-blue-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <img src="https://bitlabs.ai/favicon.ico" className="w-8 h-8 filter grayscale hover:grayscale-0 transition-all" alt="BitLabs" />
              </div>
              <div>
                <h3 className="font-black text-xl text-emerald-100 uppercase tracking-tight">BitLabs Premium Wall</h3>
                <p className="text-xs text-emerald-700 font-bold uppercase tracking-widest">Global Market Research Feed</p>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-[10px] text-emerald-900 font-black uppercase tracking-[0.3em] mb-2">Secure Link</p>
              <div className="flex items-center gap-2 justify-center sm:justify-end bg-emerald-950/20 px-4 py-2 rounded-full border border-emerald-900/50">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></span>
                <span className="text-[10px] font-black text-emerald-500 uppercase">System Active</span>
              </div>
            </div>
          </div>

          {/* Iframe Container */}
          <div className="flex-1 bg-black relative">
            <iframe
              src={bitLabs.getIframeUrl()}
              className="w-full h-full border-none opacity-80 hover:opacity-100 transition-opacity"
              title="BitLabs Offer Wall"
              onLoad={() => console.log('BitLabs Loaded')}
            />
            {/* Overlay if keys are missing (Dev Placeholder) */}
            <div className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center p-8 text-center pointer-events-none">
                <p className="text-emerald-900 mb-4 font-black uppercase tracking-[0.4em] animate-pulse">Establishing Connection...</p>
                <div className="max-w-md bg-gray-900 p-8 rounded-[2rem] border border-emerald-900/50 pointer-events-auto shadow-2xl">
                    <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center text-3xl mb-6 mx-auto border border-blue-500/50">🔑</div>
                    <p className="text-emerald-500 text-sm font-bold uppercase tracking-widest leading-relaxed mb-6">
                        System requires BitLabs Access Key.<br/>
                        <span className="text-emerald-900 text-[10px] mt-2 block">Configure in services/bitLabsService.ts</span>
                    </p>
                    <button className="bg-yellow-400 hover:bg-yellow-300 text-black px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(250,204,21,0.2)]">
                        Initialize Terminal
                    </button>
                </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="bg-gray-950 p-8 rounded-3xl border border-emerald-900/20 shadow-xl overflow-hidden relative">
                <div className="w-full h-40 bg-emerald-950/20 border border-emerald-900/30 rounded-2xl mb-6 animate-pulse"></div>
                <div className="h-4 w-3/4 bg-emerald-950/30 rounded-lg mb-4 animate-pulse"></div>
                <div className="h-4 w-1/2 bg-emerald-950/30 rounded-lg mb-8 animate-pulse"></div>
                <div className="h-14 w-full bg-emerald-950/40 rounded-2xl animate-pulse"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OfferWall;
