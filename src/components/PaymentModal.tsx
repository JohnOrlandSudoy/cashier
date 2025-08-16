import React, { useState } from 'react';
import { Order } from '../types';
import { X, CreditCard, Smartphone, Receipt } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Partial<Order>;
  onProcessPayment: (paymentMethod: 'cash' | 'gcash', amountReceived?: number) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ 
  isOpen, 
  onClose, 
  order, 
  onProcessPayment 
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'gcash'>('cash');
  const [amountReceived, setAmountReceived] = useState<string>('');
  const [showChange, setShowChange] = useState(false);

  if (!isOpen) return null;

  const total = order.total || 0;
  const receivedAmount = parseFloat(amountReceived) || 0;
  const change = receivedAmount - total;

  const handleProcessPayment = () => {
    if (paymentMethod === 'cash') {
      if (receivedAmount < total) {
        alert('Insufficient payment amount');
        return;
      }
      setShowChange(true);
    }
    onProcessPayment(paymentMethod, receivedAmount);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Process Payment</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Order Total</span>
              <span className="text-2xl font-bold text-gray-900">
                ₱{total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                  paymentMethod === 'cash'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span>Cash</span>
              </button>
              <button
                onClick={() => setPaymentMethod('gcash')}
                className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                  paymentMethod === 'gcash'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Smartphone className="w-5 h-5" />
                <span>GCash</span>
              </button>
            </div>
          </div>

          {paymentMethod === 'cash' && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount Received
              </label>
              <input
                type="number"
                step="0.01"
                value={amountReceived}
                onChange={(e) => setAmountReceived(e.target.value)}
                placeholder={total.toFixed(2)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {receivedAmount > 0 && (
                <div className="mt-2 p-2 bg-green-50 rounded border-l-4 border-green-400">
                  <span className="text-green-700 font-medium">
                    Change: ₱{Math.max(0, change).toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          )}

          {paymentMethod === 'gcash' && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-center">
                <div className="w-32 h-32 bg-white rounded-lg mx-auto mb-3 flex items-center justify-center border">
                  <span className="text-xs text-gray-500">QR Code</span>
                </div>
                <p className="text-sm text-blue-700">
                  Show this QR code to customer for GCash payment
                </p>
              </div>
            </div>
          )}

          <button
            onClick={handleProcessPayment}
            disabled={paymentMethod === 'cash' && receivedAmount < total}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium"
          >
            <Receipt className="w-5 h-5" />
            Complete Payment & Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};