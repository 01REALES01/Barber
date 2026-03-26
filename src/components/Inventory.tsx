import React from 'react';
import { motion } from 'motion/react';
import { Package, AlertTriangle, Plus, Search, Filter, ArrowUpRight, MoreVertical } from 'lucide-react';
import { InventoryItem } from '../types';

export const Inventory: React.FC = () => {
  const items: InventoryItem[] = [
    { id: '1', name: 'Matte Clay (Structure)', sku: 'SKU-001-MC', stock: 42, minStock: 20, maxStock: 100, price: 24.00, supplier: 'Vane Grooming', status: 'stable', image: 'https://picsum.photos/seed/clay/200/200' },
    { id: '2', name: 'Sea Salt Spray', sku: 'SKU-042-SS', stock: 8, minStock: 15, maxStock: 50, price: 18.50, supplier: 'Oceanic Labs', status: 'critical', image: 'https://picsum.photos/seed/spray/200/200' },
    { id: '3', name: 'Beard Oil (Sandalwood)', sku: 'SKU-012-BO', stock: 15, minStock: 10, maxStock: 40, price: 32.00, supplier: 'Vane Grooming', status: 'low', image: 'https://picsum.photos/seed/oil/200/200' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="flex justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h3 className="text-[3.5rem] font-black leading-none tracking-tighter uppercase mb-4">INVENTORY_CONTROL</h3>
          <p className="text-secondary uppercase tracking-[0.2em] font-bold text-xs">Stock Ledger & Procurement Logistics</p>
        </div>
        <div className="flex gap-4">
          <button className="px-8 py-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-colors flex items-center gap-2">
            <Plus size={14} /> Add New SKU
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Total Assets', value: '$12,480.00' },
          { label: 'Active SKUs', value: '42' },
          { label: 'Critical Alerts', value: '03', color: 'text-error' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 ghost-border">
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
              <input type="text" placeholder="FILTER BY NAME / SKU" className="pl-10 pr-4 py-2 bg-surface-low border-0 text-[10px] font-bold tracking-widest w-64 uppercase" />
            </div>
            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-secondary hover:text-primary">
              <Filter size={14} /> Advanced Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-low">
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Item Identity</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Stock Level</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Pricing</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Supplier</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest">Status</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-low">
              {items.map((item) => (
                <tr key={item.id} className="group hover:bg-surface-low/50 transition-colors">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-surface-highest grayscale group-hover:grayscale-0 transition-all overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="font-black uppercase text-sm">{item.name}</p>
                        <p className="text-[10px] text-secondary font-bold tracking-widest">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase">
                        <span>{item.stock} / {item.maxStock}</span>
                        <span className={item.stock < item.minStock ? 'text-error' : 'text-secondary'}>
                          {Math.round((item.stock / item.maxStock) * 100)}%
                        </span>
                      </div>
                      <div className="w-48 h-1 bg-surface-highest">
                        <div 
                          className={`h-full ${item.stock < item.minStock ? 'bg-error' : 'bg-primary'}`} 
                          style={{ width: `${(item.stock / item.maxStock) * 100}%` }} 
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <p className="font-black text-sm">${item.price.toFixed(2)}</p>
                    <p className="text-[10px] text-secondary uppercase tracking-widest">Per Unit</p>
                  </td>
                  <td className="p-6">
                    <p className="text-[10px] font-black uppercase tracking-widest">{item.supplier}</p>
                  </td>
                  <td className="p-6">
                    <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest ${
                      item.status === 'critical' ? 'bg-error text-white' : 
                      item.status === 'low' ? 'bg-error/10 text-error' : 
                      'bg-success/10 text-success'
                    }`}>
                      {item.status}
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
