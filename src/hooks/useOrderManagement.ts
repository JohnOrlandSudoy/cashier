import { useState, useCallback } from 'react';
import { Order, OrderItem, MenuItem } from '../types';

export const useOrderManagement = () => {
  const [currentOrder, setCurrentOrder] = useState<Partial<Order>>({
    type: 'dine-in',
    items: [],
    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0,
    status: 'pending',
    paymentStatus: 'unpaid'
  });

  const generateOrderNumber = () => {
    const timestamp = Date.now().toString().slice(-6);
    return `ORD-${timestamp}`;
  };

  const addItem = useCallback((menuItem: MenuItem, quantity: number = 1, customizations: string[] = []) => {
    const orderItem: OrderItem = {
      id: `${menuItem.id}-${Date.now()}`,
      menuItem,
      quantity,
      customizations,
      subtotal: menuItem.price * quantity
    };

    setCurrentOrder(prev => {
      const newItems = [...(prev.items || []), orderItem];
      const subtotal = newItems.reduce((sum, item) => sum + item.subtotal, 0);
      const tax = subtotal * 0.1; // 10% tax
      const total = subtotal - (prev.discount || 0) + tax;

      return {
        ...prev,
        items: newItems,
        subtotal,
        tax,
        total
      };
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCurrentOrder(prev => {
      const newItems = (prev.items || []).filter(item => item.id !== itemId);
      const subtotal = newItems.reduce((sum, item) => sum + item.subtotal, 0);
      const tax = subtotal * 0.1;
      const total = subtotal - (prev.discount || 0) + tax;

      return {
        ...prev,
        items: newItems,
        subtotal,
        tax,
        total
      };
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setCurrentOrder(prev => {
      const newItems = (prev.items || []).map(item => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity,
            subtotal: item.menuItem.price * quantity
          };
        }
        return item;
      });

      const subtotal = newItems.reduce((sum, item) => sum + item.subtotal, 0);
      const tax = subtotal * 0.1;
      const total = subtotal - (prev.discount || 0) + tax;

      return {
        ...prev,
        items: newItems,
        subtotal,
        tax,
        total
      };
    });
  }, [removeItem]);

  const applyDiscount = useCallback((discountAmount: number) => {
    setCurrentOrder(prev => {
      const total = (prev.subtotal || 0) - discountAmount + (prev.tax || 0);
      return {
        ...prev,
        discount: discountAmount,
        total
      };
    });
  }, []);

  const clearOrder = useCallback(() => {
    setCurrentOrder({
      type: 'dine-in',
      items: [],
      subtotal: 0,
      discount: 0,
      tax: 0,
      total: 0,
      status: 'pending',
      paymentStatus: 'unpaid'
    });
  }, []);

  const confirmOrder = useCallback((customerName?: string, orderType?: 'dine-in' | 'takeout') => {
    const order: Order = {
      ...currentOrder as Order,
      id: Date.now().toString(),
      orderNumber: generateOrderNumber(),
      customerName,
      type: orderType || currentOrder.type || 'dine-in',
      createdAt: new Date(),
      estimatedReadyTime: new Date(Date.now() + 15 * 60 * 1000) // 15 minutes from now
    };

    clearOrder();
    return order;
  }, [currentOrder, clearOrder]);

  return {
    currentOrder,
    addItem,
    removeItem,
    updateQuantity,
    applyDiscount,
    clearOrder,
    confirmOrder,
    setOrderType: (type: 'dine-in' | 'takeout') => 
      setCurrentOrder(prev => ({ ...prev, type }))
  };
};