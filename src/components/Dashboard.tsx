import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, Calendar, AlertTriangle, ArrowRight } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Revenue', value: '$42,850.00', trend: '+12.4% vs last month', color: 'text-primary' },
    { label: 'New Clients', value: '128', trend: '+24 this week', color: 'text-primary' },
    { label: 'Appointments', value: '482', trend: '94% completion rate', color: 'text-primary' },
    { label: 'Inventory Alerts', value: '03', trend: 'Critical restock needed', color: 'text-error', alert: true },
  ];

  const staffOnDuty = [
    { name: 'Marcus Vane', role: 'Lead Stylist', status: 'online' },
    { name: 'Elena Ross', role: 'Senior Colorist', status: 'online' },
    { name: 'Julian Cho', role: 'Barber', status: 'offline' },
  ];

  const recentActivity = [
    { type: 'APPOINTMENT COMPLETED', detail: 'Jameson K. • $120.00 • 12:40 PM' },
    { type: 'INVENTORY RESTOCK', detail: 'Matte Clay (Unit 40) added • 11:15 AM' },
    { type: 'NEW CLIENT REGISTERED', detail: 'Sarah Parker via Online Portal • 09:30 AM' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="flex justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h3 className="text-[3.5rem] font-black leading-none tracking-tighter uppercase mb-4">DASHBOARD</h3>
          <p className="text-secondary uppercase tracking-[0.2em] font-bold text-xs">Operational Overview • Q4 2023</p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-surface-highest">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-white p-8 flex flex-col justify-between min-h-[200px] ${stat.alert ? 'bg-error/5' : ''}`}>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">{stat.label}</p>
              <p className={`text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</p>
            </div>
            <div className="flex items-center gap-2 mt-4">
              {stat.alert && <AlertTriangle size={12} className="text-error" />}
              <p className={`text-[10px] font-bold uppercase tracking-widest ${stat.alert ? 'text-error' : 'text-success'}`}>
                {stat.trend}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-surface-low p-8 border-l-8 border-primary">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tight">Revenue Performance</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">Gross earnings (USD) per week</p>
              </div>
              <div className="flex gap-4">
                {['WEEK', 'MONTH', 'YEAR'].map(t => (
                  <button key={t} className={`text-[10px] font-black tracking-widest ${t === 'WEEK' ? 'border-b-2 border-primary' : 'text-secondary'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[300px] flex items-end justify-between gap-2">
              {[40, 65, 85, 55, 75, 95, 80, 45, 90, 100, 70, 85].map((h, i) => (
                <div key={i} className="flex-1 relative group">
                  <div 
                    className={`w-full transition-all duration-500 ${i % 3 === 0 ? 'bg-primary' : 'bg-surface-highest'} group-hover:bg-primary/80`} 
                    style={{ height: `${h}%` }} 
                  />
                  <span className="absolute -bottom-6 left-0 text-[8px] font-bold uppercase text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                    W{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary text-white p-10 flex justify-between items-center">
            <div>
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Inventory Overview</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Stock Health & Procurement Status</p>
            </div>
            <div className="flex gap-12">
              <div className="text-center">
                <p className="text-4xl font-black">84%</p>
                <p className="text-[8px] font-bold uppercase tracking-widest opacity-60">Overall Stock</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-black">12</p>
                <p className="text-[8px] font-bold uppercase tracking-widest opacity-60">Active SKUs</p>
              </div>
              <button className="bg-white text-primary px-8 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-surface-highest transition-colors">
                Manage Inventory
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-12">
          <section>
            <h5 className="text-xs font-black uppercase tracking-[0.2em] mb-6">Staff On Duty</h5>
            <div className="space-y-4">
              {staffOnDuty.map((staff, i) => (
                <div key={i} className="bg-white p-4 ghost-border flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-surface-highest grayscale" />
                    <div>
                      <p className="text-sm font-bold uppercase">{staff.name}</p>
                      <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">{staff.role}</p>
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${staff.status === 'online' ? 'bg-success' : 'bg-surface-highest'}`} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h5 className="text-xs font-black uppercase tracking-[0.2em] mb-6">Recent Activity</h5>
            <div className="space-y-6">
              {recentActivity.map((activity, i) => (
                <div key={i} className="relative pl-4 border-l border-primary/20">
                  <p className="text-[9px] font-black uppercase tracking-widest text-primary mb-1">{activity.type}</p>
                  <p className="text-xs text-secondary font-medium">{activity.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
