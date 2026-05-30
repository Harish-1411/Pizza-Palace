import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiPlus, FiCheck } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const categoryColors = {
  Veg: 'bg-green-100 text-green-700',
  'Non-Veg': 'bg-red-100 text-red-700',
  Specialty: 'bg-purple-100 text-purple-700',
};

const PizzaCard = ({ pizza }) => {
  const { addToCart, isInCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [imageError, setImageError] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }

    addToCart(pizza);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const inCart = isInCart(pizza._id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="card group overflow-hidden"
    >
      <Link to={`/pizza/${pizza._id}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-orange-50 h-48">
          {!imageError ? (
            <img
              src={pizza.imageUrl}
              alt={pizza.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">🍕</div>
          )}

          {/* Category Badge */}
          <span className={`badge absolute top-3 left-3 ${categoryColors[pizza.category] || 'bg-gray-100 text-gray-700'}`}>
            {pizza.category}
          </span>

          {/* Unavailable overlay */}
          {!pizza.isAvailable && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-semibold text-sm bg-black/60 px-3 py-1.5 rounded-full">
                Currently Unavailable
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-display font-semibold text-dark text-lg leading-tight group-hover:text-primary-500 transition-colors">
              {pizza.name}
            </h3>
          </div>

          <p className="text-gray-500 text-sm line-clamp-2 mb-3 leading-relaxed">
            {pizza.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-4">
            <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
            <span className="text-sm font-semibold text-gray-700">{pizza.ratings?.toFixed(1)}</span>
            <span className="text-xs text-gray-400">({pizza.reviewCount} reviews)</span>
          </div>

          {/* Price + Add to Cart */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-primary-500">₹{pizza.price}</span>
            </div>

            {pizza.isAvailable && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleAddToCart}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  inCart || added
                    ? 'bg-green-500 text-white'
                    : 'bg-primary-500 hover:bg-primary-600 text-white'
                }`}
              >
                {inCart || added ? (
                  <><FiCheck size={15} /> In Cart</>
                ) : (
                  <><FiPlus size={15} /> Add</>
                )}
              </motion.button>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PizzaCard;
