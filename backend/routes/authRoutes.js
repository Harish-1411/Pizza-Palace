const express = require('express');
const { body } = require('express-validator');
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// ─── Validation Rules ──────────────────────────────────────────────────────

const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 50 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const updateProfileValidation = [
  body('name').optional().trim().isLength({ min: 2, max: 50 }),
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

// ─── Routes ───────────────────────────────────────────────────────────────

// POST /api/auth/register — Public
router.post('/register', registerValidation, register);

// POST /api/auth/login — Public
router.post('/login', loginValidation, login);

// GET /api/auth/profile — Protected
router.get('/profile', verifyToken, getProfile);

// PUT /api/auth/profile — Protected
router.put('/profile', verifyToken, updateProfileValidation, updateProfile);

module.exports = router;
