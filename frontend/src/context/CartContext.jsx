import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);
const CART_KEY = 'pp_cart';

export const CartProvider = ({ children }) => {
  // Initialize cart from localStorage for persistence (SRS FR-CART-02)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // ─── Persist cart to localStorage on every change ───────────────────────
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  // ─── Add to Cart (SRS FR-CART-01) ───────────────────────────────────────
  const addToCart = useCallback((pizza, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === pizza._id);
      if (existing) {
        const updated = prev.map((item) =>
          item._id === pizza._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        toast.success(`${pizza.name} quantity updated!`);
        return updated;
      }
      toast.success(`${pizza.name} added to cart! 🍕`);
      return [...prev, { ...pizza, quantity }];
    });
  }, []);

  // ─── Update Quantity (SRS FR-CART-03) ───────────────────────────────────
  const updateQuantity = useCallback((pizzaId, quantity) => {
    if (quantity < 1) {
      removeFromCart(pizzaId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === pizzaId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  // ─── Remove from Cart (SRS FR-CART-03) ──────────────────────────────────
  const removeFromCart = useCallback((pizzaId) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i._id === pizzaId);
      if (item) toast(`${item.name} removed from cart`, { icon: '🗑️' });
      return prev.filter((item) => item._id !== pizzaId);
    });
  }, []);

  // ─── Clear Cart ──────────────────────────────────────────────────────────
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // ─── Computed values (SRS FR-CART-04) ───────────────────────────────────
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isInCart = (id) => cartItems.some((item) => item._id === id);
  const getItemQuantity = (id) => cartItems.find((item) => item._id === id)?.quantity || 0;

  return (
    <CartContext.Provider value={{
      cartItems, cartCount, cartTotal,
      addToCart, updateQuantity, removeFromCart, clearCart,
      isInCart, getItemQuantity,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
