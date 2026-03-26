import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Hourglass, 
  Search, 
  Phone, 
  Clock, 
  ChevronRight, 
  Star, 
  Calendar,
  CheckCircle2,
  AlertCircle,
  Plus
} from 'lucide-react';

// --- METRICS SUB-VIEW ---
export const BarberMetrics: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="space-y-4">
        <h3 className="text-lg font-black uppercase tracking-tight">PERFORMANCE_CORE</h3>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-primary text-white p-6">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">Efficiency Rate</p>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-black tracking-tighter">94.2%</p>
              <TrendingUp size={24} className="text-success mb-1" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 border border-surface-highest">
              <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-1">Avg Session</p>
              <p className="text-2xl font-black tracking-tight">38m</p>
            </div>
            <div className="bg-white p-6 border border-surface-highest">
              <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-1">Retention</p>
              <p className="text-2xl font-black tracking-tight">72%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-secondary">WEEKLY_REVENUE</h3>
        <div className="bg-surface-low p-6 h-48 flex items-end justify-between gap-2">
          {[30, 45, 90, 65, 80, 100, 40].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className={`w-full ${i === 5 ? 'bg-primary' : 'bg-surface-highest'}`} style={{ height: `${h}%` }} />
              <span className="text-[8px] font-bold uppercase text-secondary">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 border border-surface-highest space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest">TOP_SERVICES</h3>
        <div className="space-y-4">
          {[
            { name: 'Skin Fade', count: 24, pct: 45 },
            { name: 'Beard Sculpt', count: 18, pct: 30 },
            { name: 'Hot Shave', count: 10, pct: 25 },
          ].map((s, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold uppercase">
                <span>{s.name}</span>
                <span>{s.count} sessions</span>
              </div>
              <div className="w-full h-1 bg-surface-low">
                <div className="bg-primary h-full" style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- CLIENTS SUB-VIEW (Barber Mobile Version) ---
export const BarberClients: React.FC = () => {
  const recentClients = [
    { name: 'Marcus Vane', lastService: 'Skin Fade', time: '2h ago', notes: 'Prefers low taper' },
    { name: 'Julian Thorne', lastService: 'Beard Sculpt', time: '4h ago', notes: 'Use sandalwood oil' },
    { name: 'Adrian Chen', lastService: 'Scissor Cut', time: 'Yesterday', notes: 'Texture on top' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="space-y-4">
        <h3 className="text-lg font-black uppercase tracking-tight">CLIENT_SEARCH</h3>
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" />
          <input 
            type="text" 
            placeholder="FIND CLIENT PROFILE..." 
            className="w-full bg-surface-low border-0 border-b border-primary py-4 pl-12 pr-4 text-xs font-bold tracking-widest uppercase focus:ring-0"
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-secondary">RECENT_SESSIONS</h3>
          <button className="text-[10px] font-black uppercase text-primary underline">View All</button>
        </div>

        <div className="space-y-4">
          {recentClients.map((client, i) => (
            <div key={i} className="bg-white p-5 border border-surface-highest space-y-4 active:bg-surface-low transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary flex items-center justify-center text-white font-black">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm">{client.name}</h4>
                    <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">{client.lastService} • {client.time}</p>
                  </div>
                </div>
                <button className="p-2 bg-surface-low">
                  <Plus size={14} className="text-primary" />
                </button>
              </div>
              <div className="bg-surface-low p-3 border-l-2 border-primary">
                <p className="text-[10px] font-black uppercase tracking-widest text-secondary mb-1">Barber Notes</p>
                <p className="text-xs font-medium italic">"{client.notes}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary text-white p-6 space-y-4">
        <h4 className="text-sm font-black uppercase tracking-widest">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-white text-primary py-3 text-[10px] font-black uppercase tracking-widest">New Walk-in</button>
          <button className="border border-white text-white py-3 text-[10px] font-black uppercase tracking-widest">Scan QR</button>
        </div>
      </div>
    </motion.div>
  );
};

// --- QUEUE SUB-VIEW ---
export const BarberQueue: React.FC = () => {
  const queue = [
    { name: 'S. Miller', wait: '12m', service: 'Fade', type: 'WALK-IN' },
    { name: 'R. Kent', wait: '24m', service: 'Beard', type: 'APPOINTMENT' },
    { name: 'D. Vance', wait: '45m', service: 'Full Service', type: 'WALK-IN' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="bg-primary text-white p-8 space-y-4">
        <div className="flex justify-between items-start">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Current Wait Time</p>
          <Clock size={16} className="opacity-60" />
        </div>
        <h3 className="text-5xl font-black tracking-tighter">18 MIN</h3>
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">3 Clients in line</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-[0.2em]">LIVE_QUEUE</h3>
          <button className="text-[10px] font-black uppercase text-primary underline">Manage</button>
        </div>

        <div className="space-y-3">
          {queue.map((item, i) => (
            <div key={i} className="bg-white p-4 border border-surface-highest flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-2xl font-black text-surface-highest">0{i + 1}</div>
                <div>
                  <h4 className="font-black uppercase text-sm">{item.name}</h4>
                  <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">{item.service} • {item.type}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-black text-primary">{item.wait}</p>
                <p className="text-[8px] font-bold uppercase tracking-widest text-secondary">Wait</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white border-2 border-primary py-4 font-black uppercase text-[10px] tracking-widest active:bg-primary active:text-white transition-all">
          Add Walk-in
        </button>
        <button className="bg-primary text-white py-4 font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all">
          Call Next
        </button>
      </div>

      <div className="p-6 bg-surface-low border-l-4 border-primary">
        <div className="flex items-center gap-3 mb-2">
          <AlertCircle size={14} className="text-primary" />
          <p className="text-[10px] font-black uppercase tracking-widest">Queue Alert</p>
        </div>
        <p className="text-xs font-medium leading-relaxed">
          High volume detected. Estimated wait time increasing. Consider opening an additional station.
        </p>
      </div>
    </motion.div>
  );
};
