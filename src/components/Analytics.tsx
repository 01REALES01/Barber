import React from 'react';
import { motion } from 'motion/react';
import { Download, FileText, TrendingUp, PieChart, Clock, Info } from 'lucide-react';

export const Analytics: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="flex justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h3 className="text-[3.5rem] font-black leading-none tracking-tighter uppercase mb-4">REVENUE_CORE</h3>
          <p className="text-secondary uppercase tracking-[0.2em] font-bold text-xs">Comprehensive Performance Metrics Q3 // 2024</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-white text-primary border border-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-colors flex items-center gap-2">
            <Download size={14} /> Export CSV
          </button>
          <button className="px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-colors flex items-center gap-2">
            <FileText size={14} /> PDF Report
          </button>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 bg-surface-low p-8 border-l-8 border-primary">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h4 className="text-2xl font-black uppercase tracking-tight">Revenue Performance</h4>
              <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">Gross earnings (USD) per week</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black tracking-tighter">$142,500.00</div>
              <div className="text-[10px] font-bold uppercase text-success tracking-widest">+12.4% vs Last Month</div>
            </div>
          </div>
          <div className="h-[400px] flex items-end justify-between gap-1">
            {[40, 65, 85, 55, 75, 95, 80, 45, 90, 100, 70, 85].map((h, i) => (
              <div key={i} className="flex-1 relative group">
                <div 
                  className={`w-full transition-all duration-500 ${h === 100 || h === 85 ? 'bg-primary' : 'bg-surface-highest'} group-hover:bg-primary/80`} 
                  style={{ height: `${h}%` }} 
                />
                <span className="absolute -top-6 left-0 text-[8px] font-bold uppercase text-secondary">
                  {h === 100 ? 'MAX' : `W${i + 1}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Avg Ticket Value', value: '$54.20', progress: 70 },
          { label: 'Occupancy Rate', value: '88.5%', progress: 88.5 },
          { label: 'Retention Rate', value: '74.2%', progress: 74.2 },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-8 brutalist-border">
            <p className="text-[10px] font-black uppercase tracking-widest text-secondary mb-4">{kpi.label}</p>
            <div className="text-4xl font-black mb-1">{kpi.value}</div>
            <div className="w-full h-1 bg-surface-low mt-6">
              <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${kpi.progress}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-7">
          <h5 className="text-lg font-black uppercase tracking-tight mb-8">Peak Operating Hours (Intensity)</h5>
          <div className="grid grid-cols-7 gap-2">
            <div className="col-span-1" />
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
              <div key={d} className="text-[9px] font-black uppercase text-center pb-2">{d}</div>
            ))}
            {['09:00', '12:00', '15:00', '18:00'].map(t => (
              <React.Fragment key={t}>
                <div className="text-[9px] font-black uppercase flex items-center">{t}</div>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`aspect-square ${
                      t === '12:00' && i > 2 ? 'bg-primary' : 
                      t === '15:00' && i > 3 ? 'bg-primary/80' : 
                      'bg-surface-highest'
                    }`} 
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <h5 className="text-lg font-black uppercase tracking-tight mb-8">Service Dominance</h5>
          <div className="space-y-6">
            {[
              { id: '01', name: 'Skin Fade / Scissor Cut', bookings: 482, pct: 42 },
              { id: '02', name: 'Full Beard Trim & Shape', bookings: 312, pct: 28 },
              { id: '03', name: 'Luxury Hot Towel Shave', bookings: 198, pct: 15 },
            ].map(s => (
              <div key={s.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black w-4">{s.id}</span>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest">{s.name}</p>
                      <p className="text-[9px] font-bold text-secondary">{s.bookings} Bookings</p>
                    </div>
                  </div>
                  <div className="text-xs font-black">{s.pct}%</div>
                </div>
                <div className="w-full h-[2px] bg-surface-low">
                  <div className="bg-primary h-full" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-primary text-white p-6 brutalist-border">
            <div className="flex items-center gap-4 mb-2">
              <Info size={16} className="text-secondary" />
              <p className="text-[9px] font-black uppercase tracking-widest">AI Insight</p>
            </div>
            <p className="text-xs font-medium leading-relaxed italic opacity-80">
              "Saturday afternoon slots are currently under-priced based on demand intensity. Recommend a 15% peak-hour surcharge."
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
