import { useState, useMemo } from 'react';
import { MenuGrid } from './components/MenuGrid';
import { OrderCart } from './components/OrderCart';
import { OrderStatusPanel } from './components/OrderStatusPanel';
import { PaymentModal } from './components/PaymentModal';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { useOrderManagement } from './hooks/useOrderManagement';
import { menuItems, recentOrders } from './data/mockData';
import { MenuItem, Order } from './types';
import { 
  ShoppingCart, 
  Users, 
  Package2, 
  Bell,
  User,
  RefreshCw
} from 'lucide-react';

function App() {
  const {
    currentOrder,
    addItem,
    removeItem,
    updateQuantity,
    clearOrder,
    confirmOrder,
    setOrderType
  } = useOrderManagement();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [orders, setOrders] = useState<Order[]>(recentOrders);

  // Get unique categories from menu items
  const categories = useMemo(() => {
    return Array.from(new Set(menuItems.map(item => item.category)));
  }, []);

  // Filter orders based on search query
  const filteredOrders = useMemo(() => {
    if (!searchQuery) return orders;
    return orders.filter(order =>
      order.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [orders, searchQuery]);

  const handleItemSelect = (item: MenuItem) => {
    addItem(item);
  };

  const handleProcessPayment = (paymentMethod: 'cash' | 'gcash', _amountReceived?: number) => {
    const newOrder = confirmOrder(customerName || undefined, currentOrder.type);
    setOrders(prev => [{ ...newOrder, paymentMethod, paymentStatus: 'paid' }, ...prev]);
    setShowPaymentModal(false);
    setCustomerName('');
  };

  const canProceedToPayment = currentOrder.items && currentOrder.items.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="Logo" className="w-16 h-16 rounded-lg object-contain" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">POS System</h1>
                <p className="text-sm text-gray-600">Cashier Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-gray-600" />
                <span className="text-gray-700">Cashier Staff</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Menu</h2>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                  <RefreshCw className="w-4 h-4" />
                  <span className="text-sm">Refresh</span>
                </button>
              </div>
              
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
              
              <MenuGrid
                items={menuItems}
                selectedCategory={selectedCategory}
                onItemSelect={handleItemSelect}
              />
            </div>
          </div>

          {/* Order & Controls */}
          <div className="space-y-6">
            {/* Order Type Selection */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Order Type</h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setOrderType('dine-in')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-sm transition-colors ${
                    currentOrder.type === 'dine-in'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Dine-in
                </button>
                <button
                  onClick={() => setOrderType('takeout')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-sm transition-colors ${
                    currentOrder.type === 'takeout'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Package2 className="w-4 h-4" />
                  Takeout
                </button>
              </div>
              
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Customer name (optional)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Current Order */}
            <OrderCart
              items={currentOrder.items || []}
              subtotal={currentOrder.subtotal || 0}
              discount={currentOrder.discount || 0}
              tax={currentOrder.tax || 0}
              total={currentOrder.total || 0}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
            />

            {/* Order Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={clearOrder}
                  disabled={!canProceedToPayment}
                  className="py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
                >
                  Clear Order
                </button>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  disabled={!canProceedToPayment}
                  className="py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Process Payment
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Search Orders */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Orders</h3>
            <SearchBar onSearch={setSearchQuery} />
            
            {searchQuery && (
              <div className="mt-4">
                <h4 className="font-medium text-gray-700 mb-2">Search Results</h4>
                <div className="space-y-2">
                  {filteredOrders.slice(0, 5).map(order => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{order.orderNumber}</div>
                        <div className="text-sm text-gray-600">{order.customerName || 'No name'}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₱{order.total.toFixed(2)}</div>
                        <div className="text-xs text-gray-500 capitalize">{order.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Order Status Panel */}
          <OrderStatusPanel orders={orders} />
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        order={currentOrder}
        onProcessPayment={handleProcessPayment}
      />
    </div>
  );
}

export default App;