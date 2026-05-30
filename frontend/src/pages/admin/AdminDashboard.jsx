import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiDollarSign, FiClock, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { orderAPI } from '../../services/api';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import { StatCardSkeleton } from '../../components/common/Skeletons';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await orderAPI.getStats();
        setStats(data.data);
      } catch {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = stats
    ? [
        { label: 'Total Orders', value: stats.totalOrders, icon: <FiPackage />, color: 'blue', bg: 'bg-blue-50', text: 'text-blue-600' },
        { label: 'Total Revenue', value: `₹${stats.totalRevenue?.toFixed(0) || 0}`, icon: <FiDollarSign />, color: 'green', bg: 'bg-green-50', text: 'text-green-600' },
        { label: 'Pending', value: stats.statusCounts?.Pending || 0, icon: <FiClock />, color: 'yellow', bg: 'bg-yellow-50', text: 'text-yellow-600' },
        { label: 'Delivered', value: stats.statusCounts?.Delivered || 0, icon: <FiCheckCircle />, color: 'primary', bg: 'bg-primary-50', text: 'text-primary-600' },
      ]
    : [];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's your restaurant overview.</p>
        </div>

        {/* Stat Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {loading
            ? Array(4).fill(0).map((_, i) => <StatCardSkeleton key={i} />)
            : statCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-gray-500 font-medium">{card.label}</p>
                    <div className={`w-9 h-9 rounded-xl ${card.bg} ${card.text} flex items-center justify-center`}>
                      {card.icon}
                    </div>
                  </div>
                  <p className={`text-2xl font-bold ${card.text}`}>{card.value}</p>
                </motion.div>
              ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-5 mb-8">
          <Link to="/admin/pizzas" className="card p-6 hover:shadow-card-hover transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-dark text-lg mb-1">🍕 Manage Pizzas</h3>
                <p className="text-gray-500 text-sm">Add, edit, or remove pizzas from your menu</p>
              </div>
              <FiArrowRight className="text-gray-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </Link>
          <Link to="/admin/orders" className="card p-6 hover:shadow-card-hover transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-dark text-lg mb-1">📦 Manage Orders</h3>
                <p className="text-gray-500 text-sm">View and update order statuses in real-time</p>
              </div>
              <FiArrowRight className="text-gray-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-xl">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm text-primary-500 hover:underline font-medium">View All</Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {Array(5).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-12 rounded-xl" />
              ))}
            </div>
          ) : stats?.recentOrders?.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-semibold text-gray-500 pb-3 uppercase tracking-wide">Order ID</th>
                    <th className="text-left text-xs font-semibold text-gray-500 pb-3 uppercase tracking-wide">Customer</th>
                    <th className="text-left text-xs font-semibold text-gray-500 pb-3 uppercase tracking-wide">Amount</th>
                    <th className="text-left text-xs font-semibold text-gray-500 pb-3 uppercase tracking-wide">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {stats?.recentOrders?.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 font-mono text-xs text-gray-500">#{order._id.slice(-8).toUpperCase()}</td>
                      <td className="py-3 font-medium text-dark">{order.customer?.name || 'N/A'}</td>
                      <td className="py-3 font-semibold text-primary-500">₹{order.totalAmount}</td>
                      <td className="py-3"><OrderStatusBadge status={order.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
