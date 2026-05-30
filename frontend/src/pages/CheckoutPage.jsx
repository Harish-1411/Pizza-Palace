import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [placing, setPlacing] = useState(false);
  const [errors, setErrors] = useState({});

  const DELIVERY_FEE = cartTotal >= 599 ? 0 : 49;
  const TAXES = Math.round(cartTotal * 0.05);
  const GRAND_TOTAL = cartTotal + DELIVERY_FEE + TAXES;

  const validate = () => {
    const errs = {};
    if (!address.trim() || address.trim().length < 10) {
      errs.address = 'Please enter a complete delivery address (min 10 characters)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      navigate('/menu');
      return;
    }

    setPlacing(true);
    try {
      const orderData = {
        items: cartItems.map((item) => ({ pizzaId: item._id, quantity: item.quantity })),
        deliveryAddress: address.trim(),
      };

      const { data } = await orderAPI.place(orderData);
      clearCart();
      toast.success('Order placed successfully! 🍕');
      navigate('/orders');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order. Please try again.';
      toast.error(msg);
    } finally {
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main max-w-5xl">
        <h1 className="section-title mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Delivery Address */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl mb-5 flex items-center gap-2">
                <FiMapPin className="text-primary-500" /> Delivery Address
              </h2>

              <div>
                <label className="label">Full Delivery Address *</label>
                <textarea
                  value={address}
                  onChange={(e) => { setAddress(e.target.value); setErrors({}); }}
                  placeholder="Enter your complete delivery address including house number, street, area, city, and PIN code..."
                  rows={4}
                  className={`input-field resize-none ${errors.address ? 'input-error' : ''}`}
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>
            </div>

            {/* Order Items Preview */}
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl mb-5">Order Items</h2>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item._id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-orange-50 flex-shrink-0">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                      <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-primary-500">₹{(item.price * item.quantity).toFixed(0)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div>
            <div className="card p-6 sticky top-24">
              <h2 className="font-display font-semibold text-xl mb-5">Price Summary</h2>

              <div className="space-y-3 mb-5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Items Total</span>
                  <span>₹{cartTotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className={DELIVERY_FEE === 0 ? 'text-green-600 font-medium' : ''}>
                    {DELIVERY_FEE === 0 ? 'FREE' : `₹${DELIVERY_FEE}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxes & Fees</span>
                  <span>₹{TAXES}</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                  <span>Grand Total</span>
                  <span className="text-primary-500">₹{GRAND_TOTAL.toFixed(0)}</span>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-3 mb-5 text-sm text-green-700 flex items-center gap-2">
                <FiCheckCircle /> Cash on Delivery available
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handlePlaceOrder}
                disabled={placing}
                className="btn-primary w-full py-4 flex items-center justify-center gap-2"
              >
                {placing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>🍕 Place Order — ₹{GRAND_TOTAL.toFixed(0)}</>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
