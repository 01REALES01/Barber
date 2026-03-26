/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type View = 'dashboard' | 'schedule' | 'clients' | 'inventory' | 'staff' | 'analytics' | 'settings' | 'barber-view';

export interface Appointment {
  id: string;
  time: string;
  clientName: string;
  service: string;
  status: 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  barber: string;
  revenue: number;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  efficiency: number;
  mtdCommission: number;
  avatar: string;
  isTopPerformer?: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  stock: number;
  minStock: number;
  maxStock: number;
  price: number;
  supplier: string;
  status: 'stable' | 'low' | 'critical';
  image: string;
}
