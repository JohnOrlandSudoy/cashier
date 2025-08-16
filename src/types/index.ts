// Core types for the cashier system
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  ingredients: string[];
  available: boolean;
  preparationTime: number; // in minutes
}

export interface OrderItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  customizations: string[];
  subtotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName?: string;
  type: 'dine-in' | 'takeout';
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  paymentStatus: 'unpaid' | 'paid';
  paymentMethod?: 'cash' | 'gcash';
  createdAt: Date;
  estimatedReadyTime?: Date;
  notes?: string;
}

export interface PreOrder extends Order {
  scheduledTime: Date;
}

export interface InventoryItem {
  id: string;
  name: string;
  currentStock: number;
  minimumStock: number;
  unit: string;
}

export interface Discount {
  id: string;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  conditions?: string;
}