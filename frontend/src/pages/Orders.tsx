import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Package, X, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ordersApi } from '../lib/api';

interface Order {
  _id: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    productId: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
  }>;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: string;
}

export function Orders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [returnType, setReturnType] = useState<'return' | 'replacement'>('return');
  const [returnReason, setReturnReason] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const orders = await ordersApi.getAll();
      console.log('Fetched orders:', orders); // Debug log
      // Backend already filters orders for authenticated user
      setOrders(Array.isArray(orders) ? orders : []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (!confirm('Are you sure you want to cancel this order?')) return;

    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(`http://localhost:5001/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ status: 'cancelled' })
      });

      if (response.ok) {
        alert('Order cancelled successfully!');
        fetchOrders();
      } else {
        const errorData = await response.json();
        alert(`Failed to cancel order: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert('Failed to cancel order');
    }
  };

  const openReturnModal = (order: Order) => {
    setSelectedOrder(order);
    setShowReturnModal(true);
  };

  const handleReturnRequest = async () => {
    if (!returnReason.trim()) {
      alert('Please provide a reason for return/replacement');
      return;
    }

    try {
      // In a real app, you'd create a return request in the backend
      alert(`${returnType === 'return' ? 'Return' : 'Replacement'} request submitted!\nReason: ${returnReason}\n\nOur team will contact you within 24-48 hours.`);
      setShowReturnModal(false);
      setReturnReason('');
    } catch (error) {
      console.error('Error submitting return:', error);
      alert('Failed to submit return request');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-lux-emerald/20 text-lux-emerald border-lux-emerald/30';
      case 'shipped': return 'bg-blue-500/20 text-blue-400 border-blue-400/30';
      case 'processing': return 'bg-lux-gold/20 text-lux-gold border-lux-gold/30';
      case 'cancelled': return 'bg-lux-crimson/20 text-lux-crimson border-lux-crimson/30';
      default: return 'bg-lux-silver/20 text-lux-silver border-lux-silver/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-lux-midnight py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-lux-silver hover:text-lux-gold mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </Link>
          <h1 className="text-4xl font-display font-bold text-lux-pearl bg-gradient-to-r from-lux-pearl via-lux-gold to-lux-bronze bg-clip-text text-transparent">
            Your Orders
          </h1>
          <p className="text-lux-silver mt-2 font-body">View and manage your luxury collection orders</p>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="bg-lux-graphite/50 backdrop-blur-md border border-lux-gold/20 rounded-xl p-12 text-center">
            <Package className="w-16 h-16 mx-auto text-lux-gold mb-4" />
            <h3 className="text-xl font-medium text-lux-pearl mb-2 font-display">No orders yet</h3>
            <p className="text-lux-silver mb-6 font-body">Start shopping to see your luxury orders here</p>
            <Link
              to="/"
              className="inline-block bg-gold-gradient text-lux-midnight px-8 py-3 rounded-full font-semibold hover:shadow-gold-glow transition-all duration-300 hover:scale-105"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-lux-graphite/30 backdrop-blur-md border border-lux-gold/20 rounded-xl overflow-hidden hover:border-lux-gold/40 transition-all duration-300">
                {/* Order Header */}
                <div className="bg-lux-graphite/50 px-6 py-4 border-b border-lux-gold/20">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <p className="text-xs text-lux-silver font-mono tracking-wide">ORDER PLACED</p>
                        <p className="text-sm font-medium text-lux-pearl font-body">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-lux-silver font-mono tracking-wide">TOTAL</p>
                        <p className="text-sm font-semibold text-lux-gold font-mono">₹{order.total.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-lux-silver font-mono tracking-wide">PAYMENT</p>
                        <p className="text-sm font-medium text-lux-pearl capitalize font-body">{order.paymentMethod}</p>
                      </div>
                    </div>
                    <div>
                      <span className={`px-4 py-2 rounded-full text-xs font-semibold font-mono tracking-wide ${getStatusColor(order.status)} border`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-4 bg-lux-midnight/30 rounded-lg border border-lux-gold/10">
                        <img
                          src={item.image || '/api/placeholder/80/80'}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg border border-lux-gold/20"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-lux-pearl font-body mb-1">{item.name}</h3>
                          <p className="text-sm text-lux-silver font-body mb-1">Quantity: {item.quantity}</p>
                          <p className="text-sm font-semibold text-lux-gold font-mono">₹{item.price.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Address */}
                  <div className="mt-6 pt-6 border-t border-lux-gold/20">
                    <p className="text-sm font-semibold text-lux-gold mb-2 font-mono tracking-wide">SHIPPING ADDRESS</p>
                    <p className="text-sm text-lux-silver font-body leading-relaxed">
                      <span className="text-lux-pearl">{order.shippingAddress.fullName}</span><br />
                      {order.shippingAddress.address}<br />
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                      {order.shippingAddress.country}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-6 border-t border-lux-gold/20 flex flex-wrap gap-3">
                    {order.status === 'delivered' && (
                      <>
                        <button
                          onClick={() => openReturnModal(order)}
                          className="px-6 py-2 border border-lux-gold/30 rounded-full text-sm font-medium text-lux-gold hover:bg-lux-gold/10 transition-all duration-300 font-body"
                        >
                          Return or Replace Items
                        </button>
                      </>
                    )}
                    {(order.status === 'pending' || order.status === 'processing') && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        className="px-6 py-2 border border-lux-crimson/30 rounded-full text-sm font-medium text-lux-crimson hover:bg-lux-crimson/10 transition-all duration-300 font-body"
                      >
                        Cancel Order
                      </button>
                    )}
                    {order.status === 'shipped' && (
                      <button className="px-6 py-2 border border-lux-gold/30 rounded-full text-sm font-medium text-lux-gold hover:bg-lux-gold/10 transition-all duration-300 font-body">
                        Track Package
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Return/Replacement Modal */}
      {showReturnModal && selectedOrder && (
        <div className="fixed inset-0 bg-lux-midnight/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-lux-graphite border border-lux-gold/30 rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowReturnModal(false)}
              className="absolute top-4 right-4 text-lux-silver hover:text-lux-gold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-display font-semibold text-lux-pearl mb-6">Return or Replace Items</h2>

            <div className="space-y-6">
              {/* Return Type Selection */}
              <div>
                <label className="block text-sm font-medium text-lux-gold mb-3 font-mono tracking-wide">SELECT TYPE</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setReturnType('return')}
                    className={`p-4 border-2 rounded-lg transition-all text-left ${
                      returnType === 'return'
                        ? 'border-lux-gold bg-lux-gold/10'
                        : 'border-lux-gold/30 hover:border-lux-gold/50'
                    }`}
                  >
                    <ArrowLeft className={`w-5 h-5 mb-2 ${returnType === 'return' ? 'text-lux-gold' : 'text-lux-silver'}`} />
                    <div className={`text-sm font-medium font-body ${returnType === 'return' ? 'text-lux-gold' : 'text-lux-pearl'}`}>Return</div>
                    <div className="text-xs text-lux-silver">Get refund</div>
                  </button>
                  <button
                    onClick={() => setReturnType('replacement')}
                    className={`p-4 border-2 rounded-lg transition-all text-left ${
                      returnType === 'replacement'
                        ? 'border-lux-gold bg-lux-gold/10'
                        : 'border-lux-gold/30 hover:border-lux-gold/50'
                    }`}
                  >
                    <RefreshCw className={`w-5 h-5 mb-2 ${returnType === 'replacement' ? 'text-lux-gold' : 'text-lux-silver'}`} />
                    <div className={`text-sm font-medium font-body ${returnType === 'replacement' ? 'text-lux-gold' : 'text-lux-pearl'}`}>Replacement</div>
                    <div className="text-xs text-lux-silver">Get new item</div>
                  </button>
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-lux-gold mb-2 font-mono tracking-wide">
                  REASON FOR {returnType === 'return' ? 'RETURN' : 'REPLACEMENT'}
                </label>
                <textarea
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder="Please describe the issue with your luxury order..."
                  rows={4}
                  className="w-full px-4 py-3 bg-lux-midnight/50 border border-lux-gold/30 rounded-lg focus:ring-2 focus:ring-lux-gold focus:border-lux-gold text-lux-pearl placeholder-lux-silver resize-none font-body"
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleReturnRequest}
                className="w-full bg-gold-gradient text-lux-midnight py-3 rounded-full font-semibold hover:shadow-gold-glow transition-all duration-300 hover:scale-105 font-body"
              >
                Submit {returnType === 'return' ? 'Return' : 'Replacement'} Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
