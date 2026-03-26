import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, Star, TrendingUp, Clock, Calendar, MoreVertical, Plus } from 'lucide-react';
import { StaffMember } from '../types';

export const Staff: React.FC = () => {
  const staff: StaffMember[] = [
    { id: '1', name: 'Marcus Vane', role: 'Lead Stylist', efficiency: 98, mtdCommission: 1284, avatar: 'https://picsum.photos/seed/marcus/200/200', isTopPerformer: true },
    { id: '2', name: 'Elena Ross', role: 'Senior Colorist', efficiency: 92, mtdCommission: 940, avatar: 'https://picsum.photos/seed/elena/200/200' },
    { id: '3', name: 'Julian Cho', role: 'Barber', efficiency: 85, mtdCommission: 720, avatar: 'https://picsum.photos/seed/julian/200/200' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="flex justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h3 className="text-[3.5rem] font-black leading-none tracking-tighter uppercase mb-4">STAFF_ADMIN</h3>
          <p className="text-secondary uppercase tracking-[0.2em] font-bold text-xs">Talent Management & Performance Analytics</p>
        </div>
        <button className="px-8 py-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-colors flex items-center gap-2">
          <Plus size={14} /> Recruit Talent
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {staff.map((member) => (
          <div key={member.id} className="bg-white border border-surface-highest p-8 relative group">
            {member.isTopPerformer && (
              <div className="absolute top-0 right-0 bg-primary text-white px-4 py-1 text-[9px] font-black uppercase tracking-widest">
                Top Performer
              </div>
            )}
            
            <div className="flex items-center gap-6 mb-10">
              <div className="w-20 h-20 bg-surface-highest grayscale group-hover:grayscale-0 transition-all">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h4 className="text-xl font-black uppercase tracking-tight">{member.name}</h4>
                <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">{member.role}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-secondary mb-1">Efficiency Rate</p>
                  <p className="text-2xl font-black">{member.efficiency}%</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-secondary mb-1">MTD Commission</p>
                  <p className="text-2xl font-black">${member.mtdCommission}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-[10px] font-black uppercase tracking-widest">Weekly Roster</p>
                  <button className="text-[9px] font-black uppercase text-primary underline">Edit Schedule</button>
                </div>
                <div className="flex gap-1">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                    <div key={i} className={`flex-1 h-8 flex items-center justify-center text-[10px] font-black ${i < 5 ? 'bg-primary text-white' : 'bg-surface-low text-secondary'}`}>
                      {day}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-surface-low flex gap-4">
                <button className="flex-1 bg-surface-low text-primary py-3 text-[10px] font-black uppercase tracking-widest hover:bg-surface-highest transition-colors">
                  View Profile
                </button>
                <button className="w-12 h-12 flex items-center justify-center border border-surface-low hover:border-primary transition-colors">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-primary text-white p-12 flex flex-col lg:flex-row justify-between items-center gap-12">
        <div className="max-w-xl">
          <h4 className="text-3xl font-black uppercase tracking-tighter mb-4">Commission Logic Configuration</h4>
          <p className="text-sm opacity-60 leading-relaxed">Adjust global commission tiers, bonus structures for top performers, and automated payout protocols for the current fiscal quarter.</p>
        </div>
        <div className="flex gap-6">
          <div className="text-center">
            <p className="text-5xl font-black">40%</p>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Base Tier</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black">15%</p>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Product Bonus</p>
          </div>
          <button className="bg-white text-primary px-10 py-5 text-[10px] font-black uppercase tracking-widest hover:bg-surface-highest transition-colors">
            Configure Logic
          </button>
        </div>
      </div>
    </motion.div>
  );
};
