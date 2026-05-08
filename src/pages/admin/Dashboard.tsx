import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Activity, 
  Users, 
  Wallet, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  ShieldAlert,
  Zap
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { formatCurrency } from '../../lib/utils';
import { getMatches } from '../../mockData';
import { motion, AnimatePresence } from 'motion/react';

const REVENUE_DATA = [
  { time: '00:00', rev: 45000, bits: 120 },
  { time: '04:00', rev: 25000, bits: 80 },
  { time: '08:00', rev: 120000, bits: 340 },
  { time: '12:00', rev: 340000, bits: 890 },
  { time: '16:00', rev: 560000, bits: 1400 },
  { time: '20:00', rev: 890000, bits: 2100 },
  { time: '23:59', rev: 450000, bits: 1100 },
];

export default function AdminDashboard() {
  const [liveBets, setLiveBets] = useState<any[]>([]);

  useEffect(() => {
    // Simulated live bet flow
    const interval = setInterval(() => {
      const newBet = {
        id: Math.random().toString(36).slice(2, 9).toUpperCase(),
        user: `User_${Math.floor(Math.random() * 1000)}`,
        match: 'MI vs CSK',
        stake: Math.floor(Math.random() * 50000),
        odds: (Math.random() * 5 + 1.1).toFixed(2),
        risk: Math.random().toFixed(2),
        timestamp: new Date().toISOString()
      };
      setLiveBets(prev => [newBet, ...prev.slice(0, 9)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Live Liability', value: '₹4.32 Cr', trend: '+12%', icon: ShieldAlert, color: 'text-red-400' },
    { label: 'Total GGR', value: '₹89.4 Lk', trend: '+8.2%', icon: TrendingUp, color: 'text-emerald-400' },
    { label: 'Active Users', value: '4,281', trend: '+241', icon: Users, color: 'text-blue-400' },
    { label: 'Pending Payouts', value: '₹12.5 Lk', trend: '-2%', icon: Wallet, color: 'text-amber-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 mt-16">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-black italic tracking-tighter uppercase text-[#E4E6EB]">Nexus <span className="text-emerald-500">Command Center</span></h2>
          <p className="text-sm text-gray-500 font-medium tracking-tight">Real-time platform metrics and risk assessment.</p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2">
           <Zap className="w-4 h-4 text-emerald-500 fill-emerald-500" />
           <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 leading-none">Status: Production Optimized</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#15181F] rounded-2xl p-6 border border-[#2A2D35] shadow-sm relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-emerald-500/10 transition-colors"></div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                 <div className={`p-2.5 rounded-xl bg-[#0A0C10] border border-[#2A2D35] ${stat.color}`}>
                   <Icon className="w-5 h-5" />
                 </div>
                 <span className={`text-xs font-black italic ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                   {stat.trend}
                 </span>
              </div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black italic tracking-tighter text-[#E4E6EB]">{stat.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Analytics */}
        <section className="lg:col-span-8 space-y-6">
          <div className="bg-[#15181F] rounded-3xl p-8 border border-[#2A2D35] shadow-sm">
            <div className="flex items-center justify-between mb-10">
               <div className="flex items-center gap-3">
                 <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                 <h3 className="text-xl font-bold uppercase tracking-tighter italic text-[#E4E6EB]">Revenue Velocity</h3>
               </div>
               <div className="flex gap-1 bg-[#0A0C10] p-1 rounded-lg border border-[#2A2D35]">
                  <button className="px-4 py-1.5 bg-[#15181F] rounded-md text-[10px] font-black uppercase text-emerald-400 tracking-widest border border-[#2A2D35]">Hourly</button>
                  <button className="px-4 py-1.5 text-[10px] font-black uppercase text-gray-500 tracking-widest hover:text-white transition-colors">Weekly</button>
               </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2A2D35" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#4B5563" 
                    fontSize={10} 
                    fontWeight="bold"
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="#4B5563" 
                    fontSize={10} 
                    fontWeight="bold"
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `₹${v/1000}k`}
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F1115', border: '1px solid #2A2D35', borderRadius: '0.75rem', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                    labelStyle={{ color: '#9CA3AF', fontSize: '10px', fontWeight: 'bold', marginBottom: '4px' }}
                    itemStyle={{ color: '#10b981', fontSize: '12px', fontWeight: '900', fontStyle: 'italic' }}
                  />
                  <Area type="monotone" dataKey="rev" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Live Bet Flow */}
        <section className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between px-2">
             <div className="flex items-center gap-2">
               <Activity className="w-4 h-4 text-emerald-400" />
               <h3 className="text-xl font-bold uppercase tracking-tighter italic text-[#E4E6EB]">Live Stream</h3>
             </div>
             <div className="h-px flex-1 border-b border-dashed border-[#2A2D35] mx-4"></div>
          </div>

          <div className="space-y-4 h-[500px] overflow-hidden relative">
            <AnimatePresence initial={false}>
               {liveBets.map((bet) => (
                 <motion.div
                   key={bet.id}
                   initial={{ opacity: 0, x: 50, scale: 0.9 }}
                   animate={{ opacity: 1, x: 0, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.8 }}
                   className="p-4 bg-[#15181F] border border-[#2A2D35] rounded-xl relative overflow-hidden group hover:border-emerald-500/40 transition-colors"
                 >
                   <div className="flex items-center justify-between mb-3">
                     <div className="flex items-center gap-2">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                       <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{bet.user}</span>
                     </div>
                     <span className="text-[9px] font-mono text-gray-500">{new Date(bet.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                   </div>
                   <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs font-bold text-gray-400 italic mb-1">{bet.match}</p>
                        <p className="text-xl font-black italic tracking-tighter text-[#E4E6EB]">{formatCurrency(bet.stake)}</p>
                      </div>
                      <div className="text-right">
                         <div className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase border mb-2 ${
                           bet.risk > 0.8 ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                         }`}>
                           Risk: {bet.risk}
                         </div>
                         <p className="text-sm font-black italic text-[#10b981]">@{bet.odds}</p>
                      </div>
                   </div>
                 </motion.div>
               ))}
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0C10] to-transparent pointer-events-none"></div>
          </div>
        </section>
      </div>
    </div>
  );
}
