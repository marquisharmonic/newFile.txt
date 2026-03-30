/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'brand-white': '#FFFFFF',
        'brand-offwhite': '#F8F7F4',
        'brand-red': '#C62828',
        'brand-black': '#1A1A1A',
        'brand-gold': '#D4A017',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.025em',
        tighter: '-0.05em',
        widest: '0.15em',
      },
      maxWidth: {
        portal: '480px',
      },
    },
  },
  plugins: [],
}
