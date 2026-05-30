import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar, FiClock, FiShield } from 'react-icons/fi';
import { pizzaAPI } from '../services/api';
import PizzaCard from '../components/customer/PizzaCard';
import { PizzaCardSkeleton } from '../components/common/Skeletons';

const features = [
  { icon: <FiClock size={24} />, title: 'Fast Delivery', desc: 'Hot and fresh in 30 minutes or less' },
  { icon: <FiStar size={24} />, title: 'Premium Quality', desc: 'Only the finest ingredients make the cut' },
  { icon: <FiShield size={24} />, title: 'Safe & Secure', desc: 'Hygienic preparation, every single time' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await pizzaAPI.getAll({ available: true });
        // Show top 4 by rating
        const sorted = [...data.data].sort((a, b) => (b.ratings || 0) - (a.ratings || 0));
        setFeatured(sorted.slice(0, 4));
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen">
      {/* ─── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-red-50 to-white py-20 md:py-32">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary-100 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/3" />

        <div className="container-main relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge bg-primary-100 text-primary-700 mb-4">🍕 Free delivery on orders above ₹599</span>
              <h1 className="section-title text-5xl md:text-6xl leading-tight mb-6">
                Crafted with <span className="text-gradient">Love</span>,<br />
                Delivered Fresh
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-md">
                Handcrafted pizzas made with premium ingredients, baked to perfection,
                and delivered straight to your door. Experience the Palace difference.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu" className="btn-primary flex items-center gap-2">
                  Explore Our Menu <FiArrowRight />
                </Link>
                <Link to="/auth" className="btn-outline">
                  Order Now
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-6 mt-10">
                <div>
                  <p className="text-2xl font-bold text-dark">10K+</p>
                  <p className="text-xs text-gray-500">Happy Customers</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <p className="text-2xl font-bold text-dark">4.9</p>
                  <p className="text-xs text-gray-500">Average Rating</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <p className="text-2xl font-bold text-dark">30min</p>
                  <p className="text-xs text-gray-500">Delivery Time</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-brand rounded-full opacity-10 animate-pulse" />
                <img
                  src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop"
                  alt="Delicious Pizza"
                  className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white"
                />
                {/* Floating cards */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2"
                >
                  <span className="text-yellow-400 text-lg">⭐</span>
                  <div>
                    <p className="text-xs text-gray-500">Rating</p>
                    <p className="text-sm font-bold">4.9/5.0</p>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ repeat: Infinity, duration: 3, delay: 1 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3"
                >
                  <p className="text-xs text-gray-500">Today's Orders</p>
                  <p className="text-sm font-bold text-primary-500">🔥 240+ served</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Features ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="container-main">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 mx-auto mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-dark text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Pizzas ─────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="container-main">
          <div className="text-center mb-12">
            <span className="badge bg-primary-100 text-primary-700 mb-3">Top Picks</span>
            <h2 className="section-title">Customer Favourites</h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">
              Our most loved pizzas, crafted with the finest ingredients and rated by thousands of happy customers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array(4).fill(0).map((_, i) => <PizzaCardSkeleton key={i} />)
              : featured.map((pizza) => <PizzaCard key={pizza._id} pizza={pizza} />)
            }
          </div>

          <div className="text-center mt-10">
            <Link to="/menu" className="btn-outline inline-flex items-center gap-2">
              View Full Menu <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-brand text-white">
        <div className="container-main text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl font-bold mb-4">Ready to Order?</h2>
            <p className="text-white/80 text-lg mb-8">
              Create your account and get your first order in under 5 minutes.
            </p>
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Get Started Free <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
