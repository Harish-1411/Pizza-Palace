import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-dark text-white py-12 mt-auto">
    <div className="container-main">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🍕</span>
            <span className="font-display font-bold text-xl">Pizza<span className="text-secondary-400">Palace</span></span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Handcrafted pizzas made with premium ingredients, baked to perfection, and delivered fresh to your door.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Quick Links</p>
          <ul className="space-y-2">
            {[['/', 'Home'], ['/menu', 'Our Menu'], ['/auth', 'Sign In'], ['/orders', 'My Orders']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-gray-400 hover:text-secondary-400 text-sm transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <p className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>📞 +91 98765 43210</li>
            <li>📧 hello@pizzapalace.in</li>
            <li>📍 123 Pizza Street, Food Court</li>
            <li className="text-gray-500 text-xs pt-2">Mon–Sun: 10:00 AM – 11:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-gray-500 text-xs">© {new Date().getFullYear()} Pizza Palace. All rights reserved.</p>
        <p className="text-gray-500 text-xs">
          Built with <span className="text-primary-400">React · Node.js · MongoDB</span> · MERN Stack
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
