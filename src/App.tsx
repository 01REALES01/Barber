import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Package, 
  BadgeCheck, 
  BarChart3, 
  Settings,
  Scissors,
  TrendingUp,
  Hourglass,
  Wallet,
  CheckCircle2,
  Plus
} from 'lucide-react';
import { View } from './types';
import { Sidebar, TopBar } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Analytics } from './components/Analytics';
import { SettingsView } from './components/Settings';
import { Inventory } from './components/Inventory';
import { Staff } from './components/Staff';
import { ClientsAdmin } from './components/ClientsAdmin';
import { BarberMetrics, BarberClients, BarberQueue } from './components/BarberMobile';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'analytics': return <Analytics />;
      case 'settings': return <SettingsView />;
      case 'inventory': return <Inventory />;
      case 'staff': return <Staff />;
      case 'clients': return <ClientsAdmin />;
      case 'barber-view': return <BarberView />;
      default: return <div className="p-12 text-center text-secondary uppercase font-black tracking-widest">View Under Construction</div>;
    }
  };

  if (currentView === 'barber-view') {
    return <BarberView onExit={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <div className="ml-64">
        <TopBar title={`${currentView.toUpperCase()} // PERFORMANCE`} />
        <main className="p-12">
          {renderView()}
        </main>
        
        <button 
          onClick={() => setCurrentView('barber-view')}
          className="fixed bottom-8 right-8 bg-primary text-white w-14 h-14 flex items-center justify-center shadow-2xl hover:scale-105 transition-transform z-50"
        >
          <Scissors size={24} />
        </button>
      </div>
    </div>
  );
}

const BarberView: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [activeSubView, setActiveSubView] = useState<'SCHEDULE' | 'METRICS' | 'CLIENTS' | 'QUEUE'>('SCHEDULE');

  const renderSubView = () => {
    switch (activeSubView) {
      case 'SCHEDULE':
        return (
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-tight uppercase">TIMELINE</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary animate-pulse" />
                <span className="text-[0.6875rem] font-bold uppercase tracking-widest">REAL TIME</span>
              </div>
            </div>

            <div className="relative pl-8 space-y-12 border-l border-surface-highest">
              {[
                { time: '09:00 — 09:45', client: 'Marcus V.', service: 'Classic Fade + Beard Sculpt', status: 'IN_PROGRESS', active: true },
                { time: '10:00 — 10:30', client: 'Julian Thorne', service: 'Executive Cut', status: 'CONFIRMED' },
                { time: '10:45 — 11:30', client: 'Adrian Chen', service: 'Scissor Cut + Hair Spa', status: 'CONFIRMED' },
              ].map((entry, i) => (
                <div key={i} className="relative">
                  <div className={`absolute -left-[37px] top-0 w-4 h-4 ${entry.active ? 'bg-primary' : 'bg-white border border-surface-highest'} ring-4 ring-background`} />
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-start">
                      <span className={`text-[0.75rem] font-bold tracking-widest ${entry.active ? 'text-primary' : 'text-secondary'}`}>{entry.time}</span>
                      <span className={`px-2 py-0.5 text-[10px] font-bold tracking-widest ${entry.active ? 'bg-primary text-white' : 'border border-surface-highest text-secondary'}`}>
                        {entry.status}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold tracking-tight uppercase">{entry.client}</h4>
                    <p className="text-sm text-secondary uppercase tracking-tight">{entry.service}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 glass p-6 border border-surface-highest">
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="text-sm font-bold uppercase tracking-widest">UP NEXT IN QUEUE</h5>
                  <p className="text-xs text-secondary mt-1">S. MILLER (12:30)</p>
                </div>
                <button 
                  onClick={() => setActiveSubView('QUEUE')}
                  className="bg-primary text-white px-6 py-3 text-[0.75rem] font-bold uppercase tracking-widest active:scale-95 transition-all"
                >
                  OPEN_STALL
                </button>
              </div>
            </div>
          </motion.section>
        );
      case 'METRICS':
        return <BarberMetrics />;
      case 'CLIENTS':
        return <BarberClients />;
      case 'QUEUE':
        return <BarberQueue />;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="bg-white flex justify-between items-center w-full px-6 py-4 fixed top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-surface-highest flex items-center justify-center overflow-hidden">
             <div className="w-full h-full bg-primary" />
          </div>
          <h1 className="font-bold tracking-tighter uppercase text-xl font-black">BARBER_OS</h1>
        </div>
        <button onClick={onExit} className="text-primary"><Settings size={20} /></button>
      </header>

      <main className="pt-20 px-6">
        <section className="mb-12">
          <div className="flex justify-between items-end mb-2">
            <p className="text-[0.6875rem] font-bold uppercase tracking-widest text-secondary">TODAY_STATUS</p>
            <p className="text-[0.6875rem] font-bold uppercase tracking-widest text-primary">OCT 24, 2023</p>
          </div>
          <h2 className="text-[3.5rem] font-bold tracking-tighter leading-none mb-6">9 ACTIVE</h2>
          
          <div className="grid grid-cols-2 gap-px bg-surface-highest">
            <div className="bg-white p-6">
              <p className="text-[0.75rem] font-bold uppercase tracking-widest text-secondary mb-1">EARNINGS</p>
              <p className="text-2xl font-bold tracking-tight">$482.50</p>
            </div>
            <div className="bg-white p-6">
              <p className="text-[0.75rem] font-bold uppercase tracking-widest text-secondary mb-1">TIPS</p>
              <p className="text-2xl font-bold tracking-tight">$124.00</p>
            </div>
          </div>
        </section>

        {renderSubView()}
      </main>

      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-stretch h-16 bg-white/80 backdrop-blur-xl border-t border-surface-highest z-50">
        {[
          { id: 'SCHEDULE', icon: Calendar, label: 'SCHEDULE' },
          { id: 'METRICS', icon: TrendingUp, label: 'METRICS' },
          { id: 'CLIENTS', icon: Users, label: 'CLIENTS' },
          { id: 'QUEUE', icon: Hourglass, label: 'QUEUE' },
        ].map((item) => (
          <button 
            key={item.id} 
            onClick={() => setActiveSubView(item.id as any)}
            className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-all ${activeSubView === item.id ? 'bg-primary text-white' : 'text-secondary'}`}
          >
            <item.icon size={18} />
            <span className="text-[8px] font-bold uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};
