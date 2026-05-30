const express = require('express');
const { body } = require('express-validator');
const {
  getAllPizzas, getPizzaById, createPizza, updatePizza, deletePizza,
} = require('../controllers/pizzaController');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// ─── Validation ────────────────────────────────────────────────────────────

const pizzaValidation = [
  body('name').trim().notEmpty().withMessage('Pizza name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isIn(['Veg', 'Non-Veg', 'Specialty']).withMessage('Invalid category'),
  body('imageUrl').trim().notEmpty().withMessage('Image URL is required'),
];

// ─── Public Routes ────────────────────────────────────────────────────────

// GET /api/pizzas — Public (with optional ?category= and ?search= filters)
router.get('/', getAllPizzas);

// GET /api/pizzas/:id — Public
router.get('/:id', getPizzaById);

// ─── Admin-Only Routes ────────────────────────────────────────────────────

// POST /api/pizzas — Admin
router.post('/', verifyToken, isAdmin, pizzaValidation, createPizza);

// PUT /api/pizzas/:id — Admin
router.put('/:id', verifyToken, isAdmin, updatePizza);

// DELETE /api/pizzas/:id — Admin
router.delete('/:id', verifyToken, isAdmin, deletePizza);

module.exports = router;
