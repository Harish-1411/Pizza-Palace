import React from 'react';

const statusConfig = {
  Pending:         { color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-400', label: 'Pending' },
  Confirmed:       { color: 'bg-blue-100 text-blue-800',    dot: 'bg-blue-400',   label: 'Confirmed' },
  Preparing:       { color: 'bg-orange-100 text-orange-800', dot: 'bg-orange-400', label: 'Preparing' },
  'Out for Delivery': { color: 'bg-purple-100 text-purple-800', dot: 'bg-purple-400', label: 'Out for Delivery' },
  Delivered:       { color: 'bg-green-100 text-green-800',  dot: 'bg-green-400',  label: 'Delivered' },
  Cancelled:       { color: 'bg-red-100 text-red-800',      dot: 'bg-red-400',    label: 'Cancelled' },
};

const OrderStatusBadge = ({ status, size = 'sm' }) => {
  const config = statusConfig[status] || { color: 'bg-gray-100 text-gray-700', dot: 'bg-gray-400', label: status };
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <span className={`badge ${config.color} ${textSize} gap-1.5`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} ${status !== 'Cancelled' && status !== 'Delivered' ? 'animate-pulse' : ''}`} />
      {config.label}
    </span>
  );
};

export default OrderStatusBadge;
