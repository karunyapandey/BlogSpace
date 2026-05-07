/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 80px rgba(124, 58, 237, 0.18)',
        soft: '0 24px 60px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at top left, rgba(124, 58, 237, 0.25), transparent 35%), radial-gradient(circle at bottom right, rgba(14, 165, 233, 0.18), transparent 25%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
        typing: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        typing: 'typing 2.5s steps(30) forwards',
      },
    },
  },
  plugins: [],
};
