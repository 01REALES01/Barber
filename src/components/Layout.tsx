import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Package, 
  BadgeCheck, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus,
  Bell,
  Moon,
  Search,
  UserCircle
} from 'lucide-react';
import { View } from '../types';
import { motion } from 'motion/react';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'staff', label: 'Staff', icon: BadgeCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ] as const;

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-low flex flex-col py-8 z-50">
      <div className="px-8 mb-12">
        <h1 className="text-2xl font-black tracking-tighter">BARBER_OS</h1>
        <p className="font-bold tracking-tight uppercase text-[10px] text-secondary mt-1">V1.0.4 ADMINISTRATION</p>
      </div>

      <nav className="flex-grow">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id as View)}
                className={`w-full px-6 py-4 flex items-center gap-4 transition-all font-bold tracking-tight uppercase text-xs ${
                  currentView === item.id 
                    ? 'bg-primary text-white' 
                    : 'text-secondary hover:bg-surface-highest'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 mt-auto space-y-4">
        <button className="w-full bg-primary text-white py-4 font-bold uppercase text-[10px] tracking-widest hover:bg-primary/90 transition-colors">
          New Appointment
        </button>
        <div className="pt-6 space-y-2 border-t border-surface-highest">
          <button 
            onClick={() => onViewChange('settings')}
            className={`w-full flex items-center gap-4 text-xs font-bold uppercase tracking-tight py-2 ${currentView === 'settings' ? 'text-primary' : 'text-secondary'}`}
          >
            <Settings size={14} /> Settings
          </button>
          <button className="w-full flex items-center gap-4 text-secondary text-xs font-bold uppercase tracking-tight py-2">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export const TopBar: React.FC<{ title: string }> = ({ title }) => {
  return (
    <header className="w-full h-16 sticky top-0 z-40 bg-white flex items-center justify-between px-12 ml-64 max-w-[calc(100%-16rem)]">
      <div className="flex items-center gap-8">
        <h2 className="font-medium uppercase text-xs tracking-widest text-primary">{title}</h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative flex items-center">
          <Search size={14} className="absolute left-3 text-secondary" />
          <input 
            type="text" 
            placeholder="SEARCH DATA..." 
            className="bg-surface-low border-0 border-b border-primary text-[10px] font-bold tracking-widest w-64 pl-10 focus:ring-0 focus:border-primary placeholder:text-secondary/50"
          />
        </div>
        <div className="flex items-center gap-4">
          <button className="text-primary hover:opacity-70 transition-opacity"><Bell size={18} /></button>
          <button className="text-primary hover:opacity-70 transition-opacity"><Moon size={18} /></button>
          <div className="w-8 h-8 bg-primary overflow-hidden">
             <UserCircle className="w-full h-full text-white p-1" />
          </div>
        </div>
      </div>
    </header>
  );
};
