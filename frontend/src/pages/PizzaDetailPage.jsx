import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiStar, FiPlus, FiMinus, FiShoppingCart } from 'react-icons/fi';
import { pizzaAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const categoryColors = {
  Veg: 'bg-green-100 text-green-700',
  'Non-Veg': 'bg-red-100 text-red-700',
  Specialty: 'bg-purple-100 text-purple-700',
};

const PizzaDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchPizza = async () => {
      try {
        const { data } = await pizzaAPI.getById(id);
        setPizza(data.data);
      } catch {
        toast.error('Pizza not found');
        navigate('/menu');
      } finally {
        setLoading(false);
      }
    };
    fetchPizza();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/auth');
      return;
    }
    addToCart(pizza, quantity);
  };

  if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  if (!pizza) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main max-w-5xl">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-500 mb-8 transition-colors"
        >
          <FiArrowLeft /> Back to Menu
        </button>

        <div className="card overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative bg-orange-50 h-72 md:h-full min-h-64">
              {!imageError ? (
                <img
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl">🍕</div>
              )}
              <span className={`badge absolute top-4 left-4 ${categoryColors[pizza.category] || 'bg-gray-100 text-gray-700'}`}>
                {pizza.category}
              </span>
            </div>

            {/* Details */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold text-dark mb-3">{pizza.name}</h1>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <FiStar className="text-yellow-400 fill-yellow-400" size={16} />
                    <span className="font-bold text-gray-700">{pizza.ratings?.toFixed(1)}</span>
                  </div>
                  <span className="text-gray-400">·</span>
                  <span className="text-gray-500 text-sm">{pizza.reviewCount} reviews</span>
                  {!pizza.isAvailable && (
                    <span className="badge bg-red-100 text-red-700 ml-2">Unavailable</span>
                  )}
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">{pizza.description}</p>

                <div className="bg-orange-50 rounded-2xl p-4 mb-6">
                  <p className="text-sm text-gray-500 mb-1">Price</p>
                  <p className="text-3xl font-bold text-primary-500">₹{pizza.price}</p>
                </div>
              </div>

              {pizza.isAvailable && (
                <div>
                  {/* Quantity selector */}
                  <div className="flex items-center gap-4 mb-6">
                    <p className="font-medium text-gray-700">Quantity:</p>
                    <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="w-8 text-center font-bold text-gray-800">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                    <span className="text-gray-500 text-sm">= ₹{(pizza.price * quantity).toFixed(0)}</span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddToCart}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
                  >
                    <FiShoppingCart size={20} />
                    Add {quantity} to Cart — ₹{(pizza.price * quantity).toFixed(0)}
                  </motion.button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PizzaDetailPage;
