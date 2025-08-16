import React from 'react';
import { Order } from '../types';
import { Clock, CheckCircle, AlertCircle, Package } from 'lucide-react';

interface OrderStatusPanelProps {
  orders: Order[];
  onOrderUpdate?: (orderId: string, status: Order['status']) => void;
}

export const OrderStatusPanel: React.FC<OrderStatusPanelProps> = ({ orders, onOrderUpdate }) => {
  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-blue-600" />;
      case 'preparing':
        return <AlertCircle className="w-4 h-4 text-orange-600" />;
      case 'ready':
        return <Package className="w-4 h-4 text-green-600" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-gray-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'preparing':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'ready':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const activeOrders = orders.filter(order => 
    !['completed', 'cancelled'].includes(order.status)
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Active Orders</h3>
        <p className="text-sm text-gray-600">{activeOrders.length} active orders</p>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {activeOrders.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No active orders</p>
          </div>
        ) : (
          activeOrders.map(order => (
            <div key={order.id} className="p-4 border-b border-gray-100 last:border-b-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">{order.orderNumber}</span>
                  {order.customerName && (
                    <span className="text-sm text-gray-600">• {order.customerName}</span>
                  )}
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span className="capitalize">{order.status}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="capitalize text-gray-600">{order.type}</span>
                  <span className="font-medium">₱{order.total.toFixed(2)}</span>
                </div>
                {order.estimatedReadyTime && (
                  <div className="text-gray-600">
                    Ready: {order.estimatedReadyTime.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                )}
              </div>

              {order.status === 'ready' && (
                <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded text-center">
                  <span className="text-green-800 font-medium">🔔 Order Ready for Pickup!</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};