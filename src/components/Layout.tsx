import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Map, AlertTriangle, ShieldAlert, User, Users } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Layout() {
  const location = useLocation();
  const hideBottomNav = ['/login', '/dashboard'].includes(location.pathname);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-900 shadow-2xl overflow-hidden relative">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      
      {!hideBottomNav && (
        <nav className="absolute bottom-0 w-full bg-slate-950/80 backdrop-blur-xl border-t border-white/10 flex justify-around items-center h-20 px-2 pb-safe z-50">
          <NavItem to="/" icon={<Map size={24} />} label="Mapa" />
          <NavItem to="/report" icon={<AlertTriangle size={24} />} label="Reportar" />
          
          {/* Glowing SOS Button */}
          <div className="relative -top-6 group">
            <div className="absolute inset-0 bg-red-600 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
            <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-20" style={{ animationDuration: '2s' }}></div>
            <button className="relative bg-gradient-to-b from-red-500 to-red-700 text-white rounded-full p-4 shadow-[0_0_30px_rgba(220,38,38,0.6)] hover:from-red-600 hover:to-red-800 transition-all active:scale-95 flex flex-col items-center justify-center border-4 border-slate-900">
              <ShieldAlert size={28} />
            </button>
          </div>
          
          <NavItem to="/feed" icon={<Users size={24} />} label="Feed" />
          <NavItem to="/profile" icon={<User size={24} />} label="Perfil" />
        </nav>
      )}
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center justify-center w-16 h-full text-slate-400 transition-colors",
          isActive && "text-blue-400"
        )
      }
    >
      {icon}
      <span className="text-[10px] font-medium mt-1">{label}</span>
    </NavLink>
  );
}
