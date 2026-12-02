/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F0',
        gold: '#C6A15B',
        burgundy: '#702B3A',
        deepgreen: '#244D3B',
        softwhite: '#FFFFFF',
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(112, 43, 58, 0.14)',
        goldglow: '0 0 30px rgba(198, 161, 91, 0.25)',
      },
    },
  },
  plugins: [],
};