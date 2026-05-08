import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Trophy, Wallet, History, User } from 'lucide-react';
import { useAuthStore } from '../../store';

export default function MobileNav() {
  const location = useLocation();
  const { logout } = useAuthStore();

  const navs = [
    { to: '/', icon: Home, label: 'Lobby' },
    { to: '/history', icon: History, label: 'Bets' },
    { to: '/wallet', icon: Wallet, label: 'Wallet' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 glass flex items-center justify-around px-6 border-t border-[#2A2D35] lg:hidden z-[100]">
      {navs.map((nav) => {
        const Icon = nav.icon;
        const isActive = location.pathname === nav.to;
        return (
          <Link
            key={nav.to}
            to={nav.to}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-emerald-500' : 'text-neutral-400'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{nav.label}</span>
          </Link>
        );
      })}
      <button
        onClick={() => {
           if(window.confirm('Sign out of your session?')) {
              logout();
           }
        }}
        className="flex flex-col items-center gap-1 text-neutral-400"
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Logout</span>
      </button>
    </nav>
  );
}
