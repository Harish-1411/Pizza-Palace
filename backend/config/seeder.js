/**
 * Database Seeder — Pizza Palace
 * Seeds the database with sample admin user and pizzas.
 * Run: node config/seeder.js
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Pizza = require('../models/Pizza');

dotenv.config();

const pizzas = [
  {
    name: 'Margherita Classic',
    description: 'The timeless classic — fresh mozzarella, rich tomato sauce, and fragrant basil on our hand-tossed crust.',
    price: 299,
    category: 'Veg',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.8,
    reviewCount: 342,
  },
  {
    name: 'Pepperoni Supreme',
    description: 'Loaded with premium pepperoni slices, melted mozzarella, and our signature spicy tomato sauce.',
    price: 399,
    category: 'Non-Veg',
    imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.9,
    reviewCount: 518,
  },
  {
    name: 'BBQ Chicken Fiesta',
    description: 'Smoky BBQ sauce, grilled chicken chunks, caramelized onions, and cheddar blend — a party on a crust.',
    price: 449,
    category: 'Non-Veg',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.7,
    reviewCount: 289,
  },
  {
    name: 'Garden Delight',
    description: 'A rainbow of fresh vegetables — bell peppers, olives, mushrooms, cherry tomatoes on garlic white sauce.',
    price: 349,
    category: 'Veg',
    imageUrl: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf9f?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.5,
    reviewCount: 176,
  },
  {
    name: 'Truffle Mushroom',
    description: 'Wild mushrooms, truffle oil drizzle, fresh thyme, and aged parmesan — an elevated gourmet experience.',
    price: 499,
    category: 'Specialty',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.9,
    reviewCount: 203,
  },
  {
    name: 'Meat Lovers Inferno',
    description: 'Double pepperoni, Italian sausage, crispy bacon, and mozzarella — not for the faint-hearted.',
    price: 549,
    category: 'Non-Veg',
    imageUrl: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.8,
    reviewCount: 421,
  },
  {
    name: 'Paneer Tikka Special',
    description: 'Marinated paneer cubes, capsicum, onions in tandoori sauce — the Indian pizza experience reimagined.',
    price: 379,
    category: 'Veg',
    imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.6,
    reviewCount: 234,
  },
  {
    name: 'Four Cheese Royale',
    description: 'Mozzarella, cheddar, gorgonzola, and ricotta — a cheese lover\'s dream on a crispy thin crust.',
    price: 429,
    category: 'Specialty',
    imageUrl: 'https://images.unsplash.com/photo-1548369937-47519962c11a?w=500&auto=format&fit=crop',
    isAvailable: true,
    ratings: 4.7,
    reviewCount: 312,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Pizza.deleteMany();
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Pizza Palace Admin',
      email: 'admin@pizzapalace.com',
      password: 'admin123456',
      role: 'admin',
    });
    console.log(`👤 Admin created: ${admin.email}`);

    // Create sample customer
    const customer = await User.create({
      name: 'Test Customer',
      email: 'customer@test.com',
      password: 'customer123',
      role: 'customer',
    });
    console.log(`👤 Customer created: ${customer.email}`);

    // Seed pizzas
    await Pizza.insertMany(pizzas);
    console.log(`🍕 ${pizzas.length} pizzas seeded`);

    console.log('\n✅ Database seeded successfully!');
    console.log('─────────────────────────────────');
    console.log('Admin:    admin@pizzapalace.com / admin123456');
    console.log('Customer: customer@test.com / customer123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDB();
