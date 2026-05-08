import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Wallet, 
  History, 
  Menu, 
  Settings, 
  User as UserIcon,
  Search,
  Bell,
  Zap,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store';
import { formatCurrency, cn } from '../../lib/utils';

export default function Header() {
  const { user, isAdmin, logout } = useAuthStore();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  
  if (isAdmin) {
    return (
      <>
        <AdminSidebar />
        <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 px-8 border-b border-[#2A2D35] flex items-center justify-between bg-[#0A0C10] z-40">
          <div className="flex items-center gap-4 bg-[#15181F] px-4 py-2 rounded-lg border border-[#2A2D35] w-96">
            <Search className="w-4 h-4 text-gray-500" />
            <input type="text" placeholder="Search records, analytics, or users..." className="bg-transparent border-none text-sm focus:ring-0 text-gray-300 w-full outline-none" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-500 rounded-full"></span>
            </button>
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
              Generate Report
            </button>
          </div>
        </header>
      </>
    );
  }

  return (
    <header className="sticky top-0 z-50 px-3 py-1 flex flex-col border-b border-[#2A2D35] bg-[#0F1115] shadow-xl">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-1 sm:gap-4">
          <Link to="/" className="p-2 hover:bg-[#15181F] rounded-lg transition-colors text-white">
            <Menu className="w-6 h-6" />
          </Link>
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/40 group-hover:scale-110 transition-transform">
               <span className="text-xl sm:text-2xl">👑</span>
            </div>
            <div className="flex flex-col -gap-1">
               <h1 className="text-sm sm:text-base font-black italic tracking-tighter text-white uppercase leading-none">WORLD</h1>
               <h1 className="text-sm sm:text-base font-black italic tracking-tighter text-emerald-500 uppercase leading-none">GAMING</h1>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
           <div className="flex flex-col items-end gap-0.5">
              <Link to="/wallet" className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                <Wallet className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs font-black text-emerald-400 italic">{formatCurrency(user?.balance || 0)}</span>
              </Link>
              <div className="flex items-center gap-2">
                <div 
                  className="flex items-center gap-1.5 px-2 py-1 group cursor-pointer relative"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                    <UserIcon className="w-3 h-3 text-emerald-500" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-black text-white italic truncate max-w-[80px] sm:max-w-none">{user?.username || 'Guest'}</span>
                  <ChevronDown className={cn("w-3 h-3 text-gray-500 transition-transform", showUserMenu && "rotate-180")} />
                  
                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-48 bg-[#15181F] border border-[#2A2D35] rounded-xl shadow-2xl overflow-hidden py-1 z-[100]"
                      >
                         <button 
                           onClick={() => logout()}
                           className="w-full px-4 py-2 flex items-center gap-2 text-[11px] font-black uppercase text-red-500 hover:bg-red-500/10 transition-colors italic"
                         >
                            <LogOut className="w-3.5 h-3.5" />
                            Sign Out
                         </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
           </div>
           
           <button className="hidden sm:flex w-10 h-10 rounded-full bg-[#15181F] border border-[#2A2D35] items-center justify-center text-gray-400 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
           </button>
        </div>
      </div>
      
      {/* Mobile Secondary Nav - Only on very small screens or consistent bottom bar */}
      <div className="flex sm:hidden items-center gap-2 mt-2 px-1">
         <div className="flex-1 bg-[#15181F] rounded-full h-9 flex items-center px-4 gap-2 border border-[#2A2D35]">
            <Search className="w-4 h-4 text-gray-500" />
            <input type="text" placeholder="Search events..." className="bg-transparent border-none text-[11px] font-bold text-gray-300 w-full outline-none" />
         </div>
         <button className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-[#0A0C10] shadow-lg shadow-emerald-500/20">
           <Zap className="w-4 h-4 fill-current" />
         </button>
      </div>
    </header>
  );
}

function AdminSidebar() {
  const { user } = useAuthStore();
  const location = useLocation();

  const links = [
    { to: '/sgyt', icon: Trophy, label: 'Dashboard' },
    { to: '/sgyt/risk', icon: Settings, label: 'Risk Monitor' },
    { to: '/sgyt/users', icon: UserIcon, label: 'User Ledger' },
    { to: '/sgyt/wallet', icon: Wallet, label: 'Transactions' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0F1115] border-r border-[#2A2D35] flex flex-col hidden lg:flex z-50">
      <div className="p-6 border-b border-[#2A2D35] flex items-center gap-3">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
          <Trophy className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-[#E4E6EB]">Nexus Admin</span>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-2 rounded-md transition-colors font-medium text-sm ${
                isActive 
                  ? 'bg-emerald-500/10 text-emerald-400' 
                  : 'text-gray-400 hover:text-white hover:bg-[#15181F]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#2A2D35] flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 shadow-lg"></div>
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-semibold truncate text-[#E4E6EB]">{user?.username}</p>
          <p className="text-xs text-gray-500 capitalize">{user?.role.replace('_', ' ')}</p>
        </div>
        <Settings className="w-4 h-4 text-gray-500 cursor-pointer hover:text-white transition-colors" />
      </div>
    </aside>
  );
}
