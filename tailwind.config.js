/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './app.jsx'],
  theme: {
    extend: {
      colors: { lime: '#c6ff00', ink: '#0c0c0c' },
      boxShadow: { glow: '0 0 28px rgba(198,255,0,.16)' }
    }
  },
  plugins: []
};
