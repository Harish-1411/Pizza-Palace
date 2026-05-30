const { validationResult } = require('express-validator');
const Pizza = require('../models/Pizza');

/**
 * GET /api/pizzas
 * Fetch all available pizzas. Supports ?category= filter (SRS FR-PIZ-01, FR-PIZ-02)
 */
const getAllPizzas = async (req, res, next) => {
  try {
    const { category, search, available } = req.query;
    const filter = {};

    // Category filter
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Availability filter — public menu only shows available pizzas
    // Admin can see all by passing ?available=all
    if (available !== 'all') {
      filter.isAvailable = true;
    }

    // Text search on name and description
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const pizzas = await Pizza.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: pizzas.length,
      data: pizzas,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/pizzas/:id
 * Fetch single pizza by ID (SRS FR-PIZ-01)
 */
const getPizzaById = async (req, res, next) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) {
      return res.status(404).json({ success: false, message: 'Pizza not found' });
    }
    res.status(200).json({ success: true, data: pizza });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/pizzas
 * Admin: Create a new pizza record (SRS FR-PIZ-03)
 */
const createPizza = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const pizza = await Pizza.create(req.body);
    res.status(201).json({ success: true, message: 'Pizza created successfully', data: pizza });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/pizzas/:id
 * Admin: Update pizza details or toggle availability (SRS FR-PIZ-03, FR-PIZ-04)
 */
const updatePizza = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    const pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!pizza) {
      return res.status(404).json({ success: false, message: 'Pizza not found' });
    }

    res.status(200).json({ success: true, message: 'Pizza updated successfully', data: pizza });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/pizzas/:id
 * Admin: Permanently delete a pizza from catalogue (SRS FR-PIZ-03)
 */
const deletePizza = async (req, res, next) => {
  try {
    const pizza = await Pizza.findByIdAndDelete(req.params.id);
    if (!pizza) {
      return res.status(404).json({ success: false, message: 'Pizza not found' });
    }
    res.status(200).json({ success: true, message: 'Pizza deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllPizzas, getPizzaById, createPizza, updatePizza, deletePizza };
