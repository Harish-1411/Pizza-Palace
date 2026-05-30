const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

// ─── Helper: Generate JWT ──────────────────────────────────────────────────
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { algorithm: 'HS256', expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
};

// ─── Helper: Send token response ──────────────────────────────────────────
const sendTokenResponse = (user, statusCode, res, message) => {
  const token = generateToken(user);
  res.status(statusCode).json({
    success: true,
    message,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
  });
};

/**
 * POST /api/auth/register
 * Register a new customer account (SRS FR-AUTH-01)
 */
const register = async (req, res, next) => {
  try {
    // Validate request body
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { name, email, password } = req.body;

    // Check if email already registered
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered. Please login instead.',
      });
    }

    // Create user (password hashed by pre-save hook in model)
    const user = await User.create({ name, email, password, role: 'customer' });

    sendTokenResponse(user, 201, res, 'Account created successfully! Welcome to Pizza Palace 🍕');
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Login and receive JWT token (SRS FR-AUTH-03)
 */
const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { email, password } = req.body;

    // Find user and explicitly select password (excluded by default)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // Compare password using bcrypt (method defined on User model)
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    sendTokenResponse(user, 200, res, 'Login successful! Welcome back 🍕');
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/profile
 * Fetch current logged-in user profile (protected)
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/auth/profile
 * Update current user's profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const { name, password } = req.body;
    const updateData = {};

    if (name) updateData.name = name;

    // Handle password update
    if (password) {
      const user = await User.findById(req.user._id).select('+password');
      user.name = name || user.name;
      user.password = password; // Pre-save hook will re-hash
      await user.save();
      return res.status(200).json({ success: true, message: 'Profile updated successfully', user: user.toSafeObject() });
    }

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, message: 'Profile updated successfully', user: updatedUser });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getProfile, updateProfile };
