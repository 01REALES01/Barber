import React from 'react';
import { motion } from 'motion/react';
import { Store, CreditCard, MessageSquare, Mail, Plus, ArrowRight, ShieldCheck, Scissors, UserSearch } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="mb-16">
        <h2 className="text-[3.5rem] font-black tracking-tighter leading-none mb-4 uppercase">Settings</h2>
        <p className="text-secondary max-w-2xl text-lg font-medium">Manage your shop infrastructure, service menu, and organizational permissions through the central command center.</p>
      </section>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-7 bg-surface-low p-10">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-bold uppercase tracking-tight flex items-center gap-3">
              <Store size={20} /> Shop Profile
            </h3>
            <button className="bg-primary text-white px-6 py-2 font-bold uppercase text-xs tracking-widest hover:opacity-90 transition-all">Update Profile</button>
          </div>
          <form className="space-y-8" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-8">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Business Name</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-bold uppercase text-sm" type="text" defaultValue="THE ARCHITECT BARBERSHOP" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Registration ID</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-bold uppercase text-sm" type="text" defaultValue="TX-9902-ADMIN" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Headquarters Address</label>
              <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-bold uppercase text-sm" type="text" defaultValue="452 Industrial District, Floor 2, Austin TX" />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Primary Contact Email</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-bold uppercase text-sm" type="email" defaultValue="admin@architect-os.com" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Phone System</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 font-bold uppercase text-sm" type="text" defaultValue="+1 (512) 880-ARCH" />
              </div>
            </div>
          </form>
        </div>

        <div className="col-span-12 lg:col-span-5 bg-primary overflow-hidden relative group min-h-[400px]">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/barber/800/1200')] bg-cover bg-center grayscale opacity-40 transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 p-10 flex flex-col justify-end">
            <span className="text-white text-[10px] font-black tracking-widest uppercase mb-2">Shop Branding</span>
            <h4 className="text-white text-3xl font-black uppercase leading-none mb-6">Visual Identity<br/>Architecture</h4>
            <button className="w-fit border border-white text-white px-6 py-2 font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-primary transition-colors">Manage Assets</button>
          </div>
        </div>

        <div className="col-span-12 bg-white border border-surface-highest p-10">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Service Menu Configuration</h3>
              <p className="text-secondary text-sm">Define specialized treatments, duration, and financial logic.</p>
            </div>
            <button className="bg-primary text-white px-8 py-3 font-bold uppercase text-xs tracking-widest flex items-center gap-2">
              <Plus size={14} /> Create Service
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-primary">
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest">Service Identity</th>
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest">Duration</th>
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest">Base Price</th>
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest">Commission %</th>
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-low">
                {[
                  { name: 'Signature Sculpt & Fade', duration: '45 MIN', price: '$65.00', comm: '40%' },
                  { name: 'Executive Hot Towel Shave', duration: '60 MIN', price: '$80.00', comm: '45%' },
                  { name: 'Beard Architecture & Tint', duration: '30 MIN', price: '$45.00', comm: '35%' },
                ].map((s, i) => (
                  <tr key={i} className="group hover:bg-surface-low transition-colors">
                    <td className="py-6 font-bold uppercase text-sm">{s.name}</td>
                    <td className="py-6 text-sm">{s.duration}</td>
                    <td className="py-6 text-sm font-black">{s.price}</td>
                    <td className="py-6 text-sm">{s.comm}</td>
                    <td className="py-6 text-right">
                      <button className="text-primary hover:underline font-bold text-xs uppercase tracking-widest">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 bg-surface-low p-10">
          <h3 className="text-xl font-bold uppercase tracking-tight mb-8">Access Control Matrix</h3>
          <div className="space-y-4">
            {[
              { role: 'Administrator', desc: 'Full System Sovereignty', icon: ShieldCheck, active: 2 },
              { role: 'Barber', desc: 'Schedule & Client Management', icon: Scissors, active: 8 },
              { role: 'Receptionist', desc: 'Booking & POS Access Only', icon: UserSearch, active: 3 },
            ].map((r, i) => (
              <div key={i} className="bg-white p-6 flex items-center justify-between border border-transparent hover:border-primary transition-all group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary flex items-center justify-center text-white">
                    <r.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-sm">{r.role}</h4>
                    <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">{r.desc}</p>
                  </div>
                </div>
                <span className="text-[10px] font-black bg-surface-low px-3 py-1 uppercase">{r.active} Active</span>
              </div>
            ))}
          </div>
          <button className="mt-8 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all">
            Define Custom Role <ArrowRight size={14} />
          </button>
        </div>

        <div className="col-span-12 lg:col-span-6 bg-surface-highest p-10 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold uppercase tracking-tight mb-8">External Protocols</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'STRIPE_GATEWAY', desc: 'Connected & Verified', icon: CreditCard, active: true },
                { id: 'TWILIO_SMS', desc: 'Credentials Required', icon: MessageSquare, active: false },
                { id: 'SENDGRID_API', desc: 'Connected & Active', icon: Mail, active: true },
              ].map((p, i) => (
                <div key={i} className="bg-white p-6 border border-primary/5">
                  <div className="flex items-center justify-between mb-4">
                    <p.icon size={24} className="text-primary" />
                    <div className={`w-2 h-2 rounded-full ${p.active ? 'bg-success animate-pulse' : 'bg-surface-highest'}`} />
                  </div>
                  <h4 className="font-bold uppercase text-xs tracking-widest mb-1">{p.id}</h4>
                  <p className="text-[10px] text-secondary uppercase">{p.desc}</p>
                </div>
              ))}
              <div className="bg-primary p-6 flex items-center justify-center border border-primary cursor-pointer hover:bg-primary/90 transition-colors">
                <span className="text-white font-black text-xs uppercase tracking-widest">Connect New</span>
              </div>
            </div>
          </div>
          <div className="mt-12 p-6 bg-primary text-white">
            <p className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-60">Global Synchronization</p>
            <p className="text-sm font-medium">Auto-backups are currently active. Last sync performed at 04:00 AM UTC.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
