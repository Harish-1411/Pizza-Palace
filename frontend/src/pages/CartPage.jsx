import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiTrash2, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const DELIVERY_FEE = cartTotal >= 599 ? 0 : 49;
  const TAXES = Math.round(cartTotal * 0.05);
  const GRAND_TOTAL = cartTotal + DELIVERY_FEE + TAXES;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="text-7xl mb-6">🛒</div>
          <h2 className="section-title text-2xl mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added any pizzas yet!</p>
          <Link to="/menu" className="btn-primary inline-flex items-center gap-2">
            Browse Menu <FiArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main">
        <div className="flex items-center justify-between mb-8">
          <h1 className="section-title">Your Cart <span className="text-primary-500">({cartCount})</span></h1>
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
            Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  className="card p-4 flex gap-4 items-center"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-orange-50">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-dark truncate">{item.name}</h3>
                    <p className="text-primary-500 font-bold">₹{item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <FiMinus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-green-50 hover:text-green-600 transition-colors"
                    >
                      <FiPlus size={12} />
                    </button>
                  </div>

                  {/* Item total */}
                  <div className="text-right min-w-16">
                    <p className="font-bold text-dark">₹{(item.price * item.quantity).toFixed(0)}</p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="font-display font-semibold text-xl mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>₹{cartTotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className={DELIVERY_FEE === 0 ? 'text-green-600 font-medium' : ''}>
                    {DELIVERY_FEE === 0 ? 'FREE' : `₹${DELIVERY_FEE}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (5%)</span>
                  <span>₹{TAXES}</span>
                </div>
              </div>

              {DELIVERY_FEE > 0 && (
                <div className="bg-orange-50 rounded-xl p-3 mb-4 text-sm text-orange-700">
                  Add ₹{(599 - cartTotal).toFixed(0)} more for FREE delivery!
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary-500">₹{GRAND_TOTAL.toFixed(0)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                <FiShoppingBag size={18} />
                Proceed to Checkout
              </button>

              <Link to="/menu" className="block text-center text-sm text-primary-500 hover:underline mt-4">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
