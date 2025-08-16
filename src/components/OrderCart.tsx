import React from 'react';
import { OrderItem } from '../types';
import { Trash2, Plus, Minus } from 'lucide-react';

interface OrderCartProps {
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export const OrderCart: React.FC<OrderCartProps> = ({
  items,
  subtotal,
  discount,
  tax,
  total,
  onUpdateQuantity,
  onRemoveItem
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Current Order</h3>
        <p className="text-sm text-gray-600">{items.length} items</p>
      </div>
      
      <div className="max-h-64 overflow-y-auto">
        {items.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p>No items in order</p>
          </div>
        ) : (
          items.map(item => (
            <div key={item.id} className="p-3 border-b border-gray-100 last:border-b-0">
              <div className="flex items-start gap-3">
                <img 
                  src={item.menuItem.image} 
                  alt={item.menuItem.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm">
                    {item.menuItem.name}
                  </h4>
                  <p className="text-xs text-gray-600">
                    ₱{item.menuItem.price.toFixed(2)} each
                  </p>
                  {item.customizations.length > 0 && (
                    <p className="text-xs text-blue-600 mt-1">
                      {item.customizations.join(', ')}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">₱{item.subtotal.toFixed(2)}</span>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₱{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-₱{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Tax (10%)</span>
              <span>₱{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-300">
              <span>Total</span>
              <span>₱{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};