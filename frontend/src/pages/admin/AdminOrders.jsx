import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiRefreshCw, FiChevronDown, FiMapPin, FiUser, FiClock } from 'react-icons/fi';
import { orderAPI } from '../../services/api';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import { OrderCardSkeleton } from '../../components/common/Skeletons';
import toast from 'react-hot-toast';

const ALL_STATUSES = ['All', 'Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
const NEXT_STATUS = {
  Pending: 'Confirmed',
  Confirmed: 'Preparing',
  Preparing: 'Out for Delivery',
  'Out for Delivery': 'Delivered',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 15 };
      if (filter !== 'All') params.status = filter;
      const { data } = await orderAPI.getAllOrders(params);
      setOrders(data.data);
      setTotalPages(data.pages || 1);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }, [filter, page]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleStatusUpdate = async (orderId, status) => {
    setUpdatingId(orderId);
    try {
      await orderAPI.updateStatus(orderId, status);
      toast.success(`Order updated to "${status}"`);
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
    });

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-title">Order Management</h1>
            <p className="text-gray-500 mt-1">Track and update all customer orders</p>
          </div>
          <button
            onClick={fetchOrders}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-500 font-medium transition-colors"
          >
            <FiRefreshCw size={15} /> Refresh
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {ALL_STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => { setFilter(s); setPage(1); }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filter === s
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => <OrderCardSkeleton key={i} />)}
          </div>
        ) : orders.length === 0 ? (
          <div className="card p-16 text-center">
            <FiFilter className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders found</h3>
            <p className="text-gray-500">Try changing the filter</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="card overflow-hidden"
              >
                {/* Order Row Header */}
                <div
                  className="p-5 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
                >
                  <div className="flex flex-wrap items-center gap-4">
                    {/* ID + Date */}
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs text-gray-400">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="font-semibold text-dark truncate">{order.customer?.name || 'Unknown'}</p>
                    </div>

                    {/* Date */}
                    <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500">
                      <FiClock size={12} />
                      {formatDate(order.createdAt)}
                    </div>

                    {/* Total */}
                    <p className="font-bold text-primary-500">₹{order.totalAmount}</p>

                    {/* Status */}
                    <OrderStatusBadge status={order.status} />

                    {/* Expand icon */}
                    <FiChevronDown
                      className={`text-gray-400 transition-transform ${expandedId === order._id ? 'rotate-180' : ''}`}
                      size={16}
                    />
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedId === order._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-gray-100 bg-gray-50/50"
                  >
                    <div className="p-5 grid md:grid-cols-2 gap-6">
                      {/* Order Items */}
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Items Ordered</p>
                        <div className="space-y-2">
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
                              <p className="text-sm font-semibold">₹{(item.price * item.quantity).toFixed(0)}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Customer & Address + Actions */}
                      <div className="space-y-4">
                        {/* Customer */}
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Customer</p>
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <FiUser size={14} className="text-primary-400" />
                            <span>{order.customer?.name}</span>
                            <span className="text-gray-400">·</span>
                            <span className="text-gray-500">{order.customer?.email}</span>
                          </div>
                        </div>

                        {/* Delivery Address */}
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Delivery Address</p>
                          <div className="flex items-start gap-2 text-sm text-gray-600 bg-white rounded-xl p-3">
                            <FiMapPin size={14} className="text-primary-400 flex-shrink-0 mt-0.5" />
                            <span>{order.deliveryAddress}</span>
                          </div>
                        </div>

                        {/* Status Actions */}
                        {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Update Status</p>
                            <div className="flex flex-wrap gap-2">
                              {/* Quick advance button */}
                              {NEXT_STATUS[order.status] && (
                                <button
                                  onClick={() => handleStatusUpdate(order._id, NEXT_STATUS[order.status])}
                                  disabled={updatingId === order._id}
                                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5 disabled:opacity-60"
                                >
                                  {updatingId === order._id
                                    ? <div className="w-3 h-3 border border-white/40 border-t-white rounded-full animate-spin" />
                                    : '→'
                                  }
                                  Mark as {NEXT_STATUS[order.status]}
                                </button>
                              )}
                              {/* Full status dropdown */}
                              <select
                                value={order.status}
                                onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                disabled={updatingId === order._id}
                                className="input-field text-xs py-2 px-3 w-auto bg-white disabled:opacity-60"
                              >
                                {ALL_STATUSES.filter((s) => s !== 'All').map((s) => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-outline py-2 px-4 text-sm disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-outline py-2 px-4 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
