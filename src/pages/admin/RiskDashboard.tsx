import React from 'react';
import { ShieldAlert, AlertTriangle, Fingerprint, Eye, Ban, ShieldCheck, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function RiskDashboard() {
  const flags = [
    { id: 'F1', user: 'User_442', type: 'Matched Betting', severity: 'High', details: 'User bet opposing sides on India vs Pakistan within 30s.', timestamp: new Date().toISOString() },
    { id: 'F2', user: 'User_89', type: 'Stake Spike', severity: 'Medium', details: 'Stake 25x higher than user 30-day average.', timestamp: new Date().toISOString() },
    { id: 'F3', user: 'User_1002', type: 'Syndicate Play', severity: 'Low', details: 'Device fingerprint shared with User_881 on same market.', timestamp: new Date().toISOString() },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black italic tracking-tighter uppercase">Risk <span className="text-orange-500">Monitor</span></h2>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span className="text-xs font-black uppercase">3 Active Flags</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
           <div className="glass rounded-[2rem] p-8 border-neutral-800 space-y-6">
              <h3 className="text-lg font-bold uppercase tracking-tighter italic border-b border-neutral-800 pb-4">Live Thresholds</h3>
              <div className="space-y-4">
                 {[
                   { label: 'Bet Delay (Live)', val: '3s', status: 'Optimal' },
                   { label: 'Max Market Liability', val: '₹10 Cr', status: 'Warning' },
                   { label: 'Risk Score Cutoff', val: '0.90', status: 'Strict' },
                 ].map(t => (
                   <div key={t.label} className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{t.label}</span>
                      <div className="text-right">
                         <p className="text-sm font-black text-white italic">{t.val}</p>
                         <p className="text-[8px] font-black uppercase tracking-tighter text-green-500">{t.status}</p>
                      </div>
                   </div>
                 ))}
              </div>
              <button className="w-full py-4 bg-neutral-950 border border-neutral-800 hover:border-orange-500/50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-neutral-400 transition-all">
                 Adjust Global Thresholds
              </button>
           </div>
           
           <div className="glass rounded-[2rem] p-8 border-neutral-800">
              <h3 className="text-lg font-bold uppercase tracking-tighter italic mb-6">Device Fingerprints</h3>
              <div className="space-y-4">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-neutral-950 rounded-xl flex items-center justify-center text-blue-500 border border-neutral-800">
                       <Fingerprint className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                       <p className="text-xs font-bold text-white italic">FP_0X8829...912</p>
                       <div className="h-1 bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
                          <div className="h-full bg-blue-500 w-[80%]"></div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
           <div className="flex items-center justify-between px-2">
             <h3 className="text-xl font-bold uppercase tracking-tighter italic">Fraud Flags Queue</h3>
             <div className="h-1 flex-1 mx-4 border-b border-dashed border-neutral-800"></div>
          </div>

          <div className="space-y-3">
             {flags.map((flag) => (
               <div key={flag.id} className="glass rounded-3xl p-6 border-neutral-800 hover:border-red-500/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group">
                  <div className="flex items-start gap-4">
                     <div className={`p-4 rounded-2xl shrink-0 ${
                       flag.severity === 'High' ? 'bg-red-600/10 text-red-600' : 'bg-amber-600/10 text-amber-600'
                     }`}>
                        <AlertTriangle className="w-6 h-6" />
                     </div>
                     <div>
                        <div className="flex items-center gap-3 mb-1">
                           <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest leading-none">{flag.user}</span>
                           <span className="text-xs font-black italic tracking-tighter text-white">{flag.type}</span>
                        </div>
                        <p className="text-xs text-neutral-500 italic max-w-md">{flag.details}</p>
                     </div>
                  </div>

                  <div className="flex gap-2 shrink-0">
                     <button className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-500 hover:text-white transition-all"><Eye className="w-4 h-4" /></button>
                     <button className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-500 hover:text-red-500 transition-all"><Ban className="w-4 h-4" /></button>
                     <button className="p-3 rounded-xl bg-orange-600 text-white shadow-lg shadow-orange-950/20"><ShieldCheck className="w-4 h-4" /></button>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
