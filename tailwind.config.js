/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif']
      },
      colors: {
        obsidian: '#060B14',
        navy: '#0B1424',
        slateCard: '#0F1B2E',
        gold: {
          400: '#E2C068',
          500: '#CFA349',
          600: '#B58932'
        }
      }
    }
  },
  safelist: ['hidden', 'flex', 'md:flex', 'md:hidden']
};
