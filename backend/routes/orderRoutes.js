const express = require('express');
const { body } = require('express-validator');
const {
  placeOrder, getMyOrders, getAllOrders, updateOrderStatus, cancelOrder, getOrderStats,
} = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// All order routes require authentication
router.use(verifyToken);

// ─── Validation ────────────────────────────────────────────────────────────

const placeOrderValidation = [
  body('items').isArray({ min: 1 }).withMessage('Order must have at least one item'),
  body('items.*.pizzaId').notEmpty().withMessage('Each item must have a pizzaId'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('deliveryAddress').trim().notEmpty().withMessage('Delivery address is required'),
];

// ─── Customer Routes ──────────────────────────────────────────────────────

// POST /api/orders — Place order (Customer)
router.post('/', placeOrderValidation, placeOrder);

// GET /api/orders/my — Customer order history
router.get('/my', getMyOrders);

// DELETE /api/orders/:id — Cancel order (Customer or Admin, only if Pending)
router.delete('/:id', cancelOrder);

// ─── Admin Routes ─────────────────────────────────────────────────────────

// GET /api/orders — All orders (Admin)
router.get('/', isAdmin, getAllOrders);

// GET /api/orders/stats — Dashboard stats (Admin)
router.get('/stats', isAdmin, getOrderStats);

// PUT /api/orders/:id/status — Update order status (Admin)
router.put('/:id/status', isAdmin, updateOrderStatus);

module.exports = router;
