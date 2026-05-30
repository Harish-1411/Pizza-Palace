const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Pizza name is required'],
      trim: true,
      maxlength: [100, 'Pizza name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Veg', 'Non-Veg', 'Specialty'],
        message: 'Category must be Veg, Non-Veg, or Specialty',
      },
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    isAvailable: {
      type: Boolean,
      default: true, // Controls menu visibility (per SRS FR-PIZ-04)
    },
    ratings: {
      type: Number,
      default: 4.0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// ─── Index for fast category filtering ────────────────────────────────────
pizzaSchema.index({ category: 1, isAvailable: 1 });
pizzaSchema.index({ name: 'text', description: 'text' }); // Text search

const Pizza = mongoose.model('Pizza', pizzaSchema);
module.exports = Pizza;
