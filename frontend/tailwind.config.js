/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Pizza Palace Brand Palette (per SRS Section 14)
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#C0392B', // Primary Red
          600: '#a93226',
          700: '#922b21',
          800: '#7b241c',
          900: '#641e16',
        },
        secondary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#E67E22', // Secondary Orange
          600: '#cf711f',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        dark: '#1C1C1C',
        light: '#F8F9FA',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-once': 'pulse 0.6s ease-in-out 1',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(0,0,0,0.12)',
        'card-hover': '0 12px 40px -8px rgba(192, 57, 43, 0.25)',
      },
    },
  },
  plugins: [],
};
