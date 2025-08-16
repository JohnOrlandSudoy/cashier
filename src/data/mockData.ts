import { MenuItem, InventoryItem, Discount, Order } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Burger',
    price: 299,
    category: 'Burgers',
    description: 'Beef patty with lettuce, tomato, and special sauce',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['beef_patty', 'lettuce', 'tomato', 'bun', 'sauce'],
    available: true,
    preparationTime: 8
  },
  {
    id: '2',
    name: 'Chicken Wings',
    price: 199,
    category: 'Appetizers',
    description: 'Crispy chicken wings with buffalo sauce',
    image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['chicken_wings', 'buffalo_sauce', 'celery'],
    available: true,
    preparationTime: 12
  },
  {
    id: '3',
    name: 'Caesar Salad',
    price: 179,
    category: 'Salads',
    description: 'Fresh romaine lettuce with Caesar dressing and croutons',
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['romaine_lettuce', 'caesar_dressing', 'croutons', 'parmesan'],
    available: false,
    preparationTime: 5
  },
  {
    id: '4',
    name: 'Margherita Pizza',
    price: 399,
    category: 'Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella, and basil',
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['pizza_dough', 'tomato_sauce', 'mozzarella', 'basil'],
    available: true,
    preparationTime: 15
  },
  {
    id: '5',
    name: 'Iced Coffee',
    price: 89,
    category: 'Beverages',
    description: 'Refreshing iced coffee with milk',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['coffee', 'ice', 'milk'],
    available: true,
    preparationTime: 3
  },
  {
    id: '6',
    name: 'Pasta Carbonara',
    price: 259,
    category: 'Pasta',
    description: 'Creamy pasta with bacon and parmesan',
    image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
    ingredients: ['pasta', 'bacon', 'cream', 'parmesan', 'eggs'],
    available: true,
    preparationTime: 10
  }
];

export const inventory: InventoryItem[] = [
  { id: '1', name: 'Beef Patty', currentStock: 50, minimumStock: 10, unit: 'pcs' },
  { id: '2', name: 'Lettuce', currentStock: 25, minimumStock: 5, unit: 'heads' },
  { id: '3', name: 'Tomato', currentStock: 30, minimumStock: 8, unit: 'pcs' },
  { id: '4', name: 'Romaine Lettuce', currentStock: 0, minimumStock: 5, unit: 'heads' },
  { id: '5', name: 'Chicken Wings', currentStock: 40, minimumStock: 15, unit: 'pcs' },
];

export const discounts: Discount[] = [
  { id: '1', name: 'Senior Citizen', type: 'percentage', value: 20, conditions: '20% off for senior citizens' },
  { id: '2', name: 'Student Discount', type: 'percentage', value: 10, conditions: '10% off for students' },
  { id: '3', name: 'Happy Hour', type: 'fixed', value: 50, conditions: '₱50 off orders above ₱500' },
];

export const recentOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-001',
    customerName: 'John Doe',
    type: 'dine-in',
    items: [],
    subtotal: 598,
    discount: 0,
    tax: 59.8,
    total: 657.8,
    status: 'preparing',
    paymentStatus: 'paid',
    paymentMethod: 'cash',
    createdAt: new Date('2025-01-23T10:30:00'),
    estimatedReadyTime: new Date('2025-01-23T10:45:00')
  },
  {
    id: '2',
    orderNumber: 'ORD-002',
    customerName: 'Jane Smith',
    type: 'takeout',
    items: [],
    subtotal: 299,
    discount: 0,
    tax: 29.9,
    total: 328.9,
    status: 'ready',
    paymentStatus: 'paid',
    paymentMethod: 'gcash',
    createdAt: new Date('2025-01-23T10:15:00'),
    estimatedReadyTime: new Date('2025-01-23T10:30:00')
  }
];