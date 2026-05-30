const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const Pizza = require('../models/Pizza');
const { ORDER_STATUSES } = require('../models/Order');

/**
 * POST /api/orders
 * Customer: Place a new order with cart items and delivery address (SRS FR-ORD-01)
 */
const placeOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const { items, deliveryAddress } = req.body;

    // Validate each pizza exists and is available, compute total server-side
    let totalAmount = 0;
    const enrichedItems = [];

    for (const item of items) {
      const pizza = await Pizza.findById(item.pizzaId);
      if (!pizza) {
        return res.status(404).json({ success: false, message: `Pizza ${item.pizzaId} not found` });
      }
      if (!pizza.isAvailable) {
        return res.status(400).json({ success: false, message: `${pizza.name} is currently unavailable` });
      }

      const itemTotal = pizza.price * item.quantity;
      totalAmount += itemTotal;

      enrichedItems.push({
        pizza: pizza._id,
        name: pizza.name,           // Snapshot at order time
        price: pizza.price,         // Snapshot at order time
        imageUrl: pizza.imageUrl,
        quantity: item.quantity,
      });
    }

    // Create order with initial status history
    const order = await Order.create({
      customer: req.user._id,
      items: enrichedItems,
      totalAmount,
      deliveryAddress,
      statusHistory: [{ status: 'Pending', updatedBy: req.user._id }],
    });

    const populatedOrder = await Order.findById(order._id).populate('customer', 'name email');

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! 🍕',
      data: populatedOrder,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders/my
 * Customer: Retrieve current customer's order history (SRS FR-ORD-03)
 */
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .sort({ createdAt: -1 })
      .populate('customer', 'name email');

    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders
 * Admin: Retrieve all orders across all customers (SRS FR-ORD-04)
 */
const getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};

    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate('customer', 'name email'),
      Order.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/orders/:id/status
 * Admin: Update the status of a specific order (SRS FR-ORD-04)
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!ORDER_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${ORDER_STATUSES.join(', ')}`,
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Push to status history for audit trail
    order.status = status;
    order.statusHistory.push({ status, updatedBy: req.user._id });
    await order.save();

    const updatedOrder = await Order.findById(order._id).populate('customer', 'name email');

    res.status(200).json({
      success: true,
      message: `Order status updated to "${status}"`,
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/orders/:id
 * Customer/Admin: Cancel a pending order (SRS FR-ORD-05)
 */
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Customers can only cancel their own orders
    if (req.user.role !== 'admin' && order.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this order' });
    }

    // Only Pending orders can be cancelled (per SRS FR-ORD-05)
    if (order.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel order with status "${order.status}". Only Pending orders can be cancelled.`,
      });
    }

    order.status = 'Cancelled';
    order.statusHistory.push({ status: 'Cancelled', updatedBy: req.user._id });
    await order.save();

    res.status(200).json({ success: true, message: 'Order cancelled successfully', data: order });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders/stats
 * Admin: Dashboard statistics
 */
const getOrderStats = async (req, res, next) => {
  try {
    const [totalOrders, totalRevenue, statusCounts, recentOrders] = await Promise.all([
      Order.countDocuments(),
      Order.aggregate([
        { $match: { status: { $ne: 'Cancelled' } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } },
      ]),
      Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Order.find().sort({ createdAt: -1 }).limit(5).populate('customer', 'name email'),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        statusCounts: statusCounts.reduce((acc, cur) => {
          acc[cur._id] = cur.count;
          return acc;
        }, {}),
        recentOrders,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { placeOrder, getMyOrders, getAllOrders, updateOrderStatus, cancelOrder, getOrderStats };
