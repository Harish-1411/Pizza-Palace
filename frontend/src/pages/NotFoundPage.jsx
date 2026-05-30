import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFoundPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center py-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-8xl mb-6"
      >
        🍕
      </motion.div>
      <h1 className="font-display text-6xl font-bold text-primary-500 mb-2">404</h1>
      <h2 className="font-display text-2xl font-semibold text-dark mb-4">Page Not Found</h2>
      <p className="text-gray-500 mb-8 max-w-sm mx-auto">
        Looks like this slice got lost in delivery. Let's get you back to something delicious.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/" className="btn-primary">Go Home</Link>
        <Link to="/menu" className="btn-outline">Browse Menu</Link>
      </div>
    </motion.div>
  </div>
);

export default NotFoundPage;
