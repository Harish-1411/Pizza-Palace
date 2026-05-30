import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiMapPin, FiClock, FiX } from 'react-icons/fi';
import { orderAPI } from '../services/api';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import { OrderCardSkeleton } from '../components/common/Skeletons';
import toast from 'react-hot-toast';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getMyOrders();
      setOrders(data.data);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(orderId);
    try {
      await orderAPI.cancel(orderId);
      toast.success('Order cancelled successfully');
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel order');
    } finally {
      setCancelling(null);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main max-w-3xl">
        <h1 className="section-title mb-8">My Orders</h1>

        {loading ? (
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => <OrderCardSkeleton key={i} />)}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">Your order history will appear here</p>
            <a href="/menu" className="btn-primary inline-block">Start Ordering</a>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="card p-5"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-400 font-mono mb-1">#{order._id.slice(-8).toUpperCase()}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <FiClock size={12} />
                      {formatDate(order.createdAt)}
                    </div>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                {/* Items */}
                <div className="space-y-2 mb-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-orange-50 flex-shrink-0">
                        {item.imageUrl && (
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover"
                            onError={(e) => { e.target.style.display = 'none'; }} />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity} × ₹{item.price}</p>
                      </div>
                      <p className="text-sm font-semibold text-primary-500">₹{(item.price * item.quantity).toFixed(0)}</p>
                    </div>
                  ))}
                </div>

                {/* Address */}
                <div className="flex items-start gap-2 text-xs text-gray-500 mb-4 bg-gray-50 rounded-xl p-3">
                  <FiMapPin className="flex-shrink-0 mt-0.5 text-primary-400" size={12} />
                  <span>{order.deliveryAddress}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-500">Total: </span>
                    <span className="font-bold text-primary-500">₹{order.totalAmount.toFixed(0)}</span>
                  </div>
                  {order.status === 'Pending' && (
                    <button
                      onClick={() => handleCancel(order._id)}
                      disabled={cancelling === order._id}
                      className="flex items-center gap-1.5 text-xs text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg font-medium transition-colors disabled:opacity-50"
                    >
                      {cancelling === order._id ? (
                        <div className="w-3 h-3 border border-red-400 border-t-transparent rounded-full animate-spin" />
                      ) : <FiX size={12} />}
                      Cancel Order
                    </button>
                  )}
                </div>

                {/* Status Progress */}
                <OrderProgress status={order.status} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Simple linear status progress indicator
const STATUSES = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
const OrderProgress = ({ status }) => {
  if (status === 'Cancelled') return null;
  const idx = STATUSES.indexOf(status);

  return (
    <div className="mt-4 pt-4 border-t border-gray-100">
      <div className="flex items-center">
        {STATUSES.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex flex-col items-center ${i > 0 ? 'flex-1' : ''}`}>
              {i > 0 && (
                <div className={`h-0.5 w-full mb-2 rounded ${i <= idx ? 'bg-primary-500' : 'bg-gray-200'}`} />
              )}
              <div className={`w-2.5 h-2.5 rounded-full ${i <= idx ? 'bg-primary-500' : 'bg-gray-200'}`} />
              <p className={`text-[9px] mt-1 text-center leading-tight ${i <= idx ? 'text-primary-600 font-semibold' : 'text-gray-400'}`}>
                {s.replace('Out for Delivery', 'On Way')}
              </p>
            </div>
            {i < STATUSES.length - 1 && i === 0 && (
              <div className={`h-0.5 flex-1 mb-2 rounded ${idx >= 1 ? 'bg-primary-500' : 'bg-gray-200'}`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
