import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX } from 'react-icons/fi';
import { pizzaAPI } from '../services/api';
import PizzaCard from '../components/customer/PizzaCard';
import { PizzaCardSkeleton } from '../components/common/Skeletons';

const CATEGORIES = ['All', 'Veg', 'Non-Veg', 'Specialty'];

const MenuPage = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchPizzas = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== 'All') params.category = category;
      if (debouncedSearch) params.search = debouncedSearch;
      const { data } = await pizzaAPI.getAll(params);
      setPizzas(data.data);
    } catch (err) {
      console.error('Failed to fetch pizzas:', err);
    } finally {
      setLoading(false);
    }
  }, [category, debouncedSearch]);

  useEffect(() => { fetchPizzas(); }, [fetchPizzas]);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="section-title mb-3">Our Menu</h1>
          <p className="text-gray-500 max-w-md mx-auto">
            Choose from our handcrafted selection of premium pizzas
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-lg mx-auto mb-8">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search pizzas by name or ingredient..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-11 pr-10"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <FiX size={18} />
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 border-2 ${
                category === cat
                  ? 'bg-primary-500 text-white border-primary-500 shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300 hover:text-primary-500'
              }`}
            >
              {cat === 'All' ? '🍕 All' : cat === 'Veg' ? '🥗 Veg' : cat === 'Non-Veg' ? '🍗 Non-Veg' : '⭐ Specialty'}
            </motion.button>
          ))}
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-gray-500 mb-6 text-center">
            {pizzas.length === 0 ? 'No pizzas found' : `Showing ${pizzas.length} pizza${pizzas.length !== 1 ? 's' : ''}`}
          </p>
        )}

        {/* Pizza Grid */}
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array(8).fill(0).map((_, i) => <PizzaCardSkeleton key={i} />)}
            </div>
          ) : pizzas.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🍕</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No pizzas found</h3>
              <p className="text-gray-500">Try a different category or search term</p>
              <button
                onClick={() => { setSearch(''); setCategory('All'); }}
                className="btn-primary mt-6 inline-block"
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${category}-${debouncedSearch}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {pizzas.map((pizza) => (
                <PizzaCard key={pizza._id} pizza={pizza} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MenuPage;
