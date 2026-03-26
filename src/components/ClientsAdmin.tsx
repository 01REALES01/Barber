import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Download, Plus, MoreVertical, UserPlus, Star } from 'lucide-react';

export const ClientsAdmin: React.FC = () => {
  const clients = [
    { id: '1', name: 'Marcus Vane', email: 'marcus@vane.com', phone: '+1 512 880 1234', totalSpent: 1240.00, visits: 24, status: 'VIP', lastVisit: '2023-10-22' },
    { id: '2', name: 'Julian Thorne', email: 'j.thorne@gmail.com', phone: '+1 512 880 5678', totalSpent: 840.50, visits: 12, status: 'GOLD', lastVisit: '2023-10-24' },
    { id: '3', name: 'Adrian Chen', email: 'adrian.c@outlook.com', phone: '+1 512 880 9012', totalSpent: 420.00, visits: 8, status: 'REGULAR', lastVisit: '2023-10-15' },
    { id: '4', name: 'Sarah Parker', email: 's.parker@web.com', phone: '+1 512 880 3456', totalSpent: 150.00, visits: 2, status: 'NEW', lastVisit: '2023-10-10' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="flex justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h3 className="text-[3.5rem] font-black leading-none tracking-tighter uppercase mb-4">CLIENT_LEDGER</h3>
          <p className="text-secondary uppercase tracking-[0.2em] font-bold text-xs">Global Database & Relationship Management</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-white text-primary border border-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-colors flex items-center gap-2">
            <Download size={14} /> Export CSV
          </button>
          <button className="px-8 py-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-colors flex items-center gap-2">
            <UserPlus size={14} /> Register Client
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-surface-highest mb-12">
        {[
          { label: 'Total Clients', value: '1,284' },
          { label: 'Active (30d)', value: '482' },
          { label: 'VIP Members', value: '94' },
          { label: 'Retention Rate', value: '74%', color: 'text-success' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8">
            <p className="text-[10px] font-black uppercase tracking-widest text-secondary mb-2">{stat.label}</p>
            <p className={`text-4xl font-black tracking-tighter ${stat.color || 'text-primary'}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-surface-highest">
        <div className="p-6 border-b border-surface-highest flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input type="text" placeholder="SEARCH BY NAME / EMAIL / PHONE" className="pl-10 pr-4 py-2 bg-surface-low border-0 text-[10px] font-bold tracking-widest w-80 uppercase" />
            </div>
            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-secondary hover:text-primary">
              <Filter size={14} /> Filter Segment
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-low">
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Client Identity</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Contact Details</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Total Spent</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Visits</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Last Visit</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Status</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-low">
              {clients.map((client) => (
                <tr key={client.id} className="group hover:bg-surface-low/50 transition-colors">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center text-white font-black text-xs">
                        {client.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black uppercase text-sm">{client.name}</p>
                        <p className="text-[10px] text-secondary font-bold tracking-widest">ID: {client.id.padStart(4, '0')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <p className="text-xs font-bold uppercase">{client.email}</p>
                    <p className="text-[10px] text-secondary font-bold tracking-widest">{client.phone}</p>
                  </td>
                  <td className="p-6">
                    <p className="font-black text-sm">${client.totalSpent.toFixed(2)}</p>
                  </td>
                  <td className="p-6">
                    <p className="text-sm font-bold">{client.visits}</p>
                  </td>
                  <td className="p-6">
                    <p className="text-xs font-bold uppercase">{client.lastVisit}</p>
                  </td>
                  <td className="p-6">
                    <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest ${
                      client.status === 'VIP' ? 'bg-primary text-white' : 
                      client.status === 'GOLD' ? 'bg-surface-highest text-primary' : 
                      'bg-surface-low text-secondary'
                    }`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="text-secondary hover:text-primary transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
