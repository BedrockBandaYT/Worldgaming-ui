import React from 'react';
import { Clock, Wallet, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

export default function TransactionQueue() {
  const queue = [
    { id: 'D102', user: 'ArjunK', amount: 25000, type: 'deposit', method: 'UPI/IMPS', status: 'pending', timestamp: new Date().toISOString() },
    { id: 'W905', user: 'Rahul_P', amount: 12000, type: 'withdrawal', method: 'Bank Transfer', status: 'pending', timestamp: new Date().toISOString() },
    { id: 'D101', user: 'Sneha_B', amount: 5000, type: 'deposit', method: 'Manual', status: 'pending', timestamp: new Date().toISOString() },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h2 className="text-3xl font-black italic tracking-tighter uppercase">Transaction <span className="text-orange-500">Queue</span></h2>
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Manual verification for all financial inflows/outflows</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
         <div className="glass rounded-[2rem] p-6 border-neutral-800">
            <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1 italic">Pending Approvals</p>
            <p className="text-3xl font-black italic tracking-tighter text-white">42 Requests</p>
         </div>
         <div className="glass rounded-[2rem] p-6 border-neutral-800">
            <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1 italic">Vol. (L24H)</p>
            <p className="text-3xl font-black italic tracking-tighter text-green-500">₹14.2 Lk</p>
         </div>
         <div className="glass rounded-[2rem] p-6 border-neutral-800">
            <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1 italic">Avg. Speed</p>
            <p className="text-3xl font-black italic tracking-tighter text-blue-500">8.5 Min</p>
         </div>
      </div>

      <div className="space-y-4">
         {queue.map((req) => (
           <div key={req.id} className="glass rounded-3xl p-6 border-neutral-800 hover:border-neutral-700 transition-all flex flex-col sm:flex-row items-center justify-between gap-6 group">
             <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl shrink-0 ${
                   req.type === 'deposit' ? 'bg-green-600/10 text-green-500 border-green-500/20' : 'bg-orange-600/10 text-orange-500 border-orange-500/20'
                }`}>
                   <Wallet className="w-6 h-6" />
                </div>
                <div>
                   <div className="flex items-center gap-3 mb-1">
                      <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest italic">{req.user}</span>
                      <span className="text-xs font-black italic tracking-tighter text-white capitalize">{req.type}</span>
                   </div>
                   <p className="text-xs text-neutral-500 italic max-w-md">Submitted via {req.method} · {new Date(req.timestamp).toLocaleTimeString()}</p>
                </div>
             </div>

             <div className="flex items-center gap-8">
                <div className="text-right">
                   <p className="text-2xl font-black italic tracking-tighter text-white">{formatCurrency(req.amount)}</p>
                   <p className="text-[9px] font-bold text-neutral-600 uppercase italic">Ref: {req.id}</p>
                </div>
                <div className="flex gap-2">
                   <button className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 text-neutral-500 hover:text-red-500 transition-all hover:bg-neutral-900 group/btn">
                      <XCircle className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                   </button>
                   <button className="p-4 px-6 rounded-2xl bg-orange-600 text-white font-black italic uppercase tracking-tighter text-xs shadow-xl shadow-orange-950/20 hover:bg-orange-500 transition-all active:scale-[0.98]">
                       Approve & Credit
                   </button>
                </div>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
}
