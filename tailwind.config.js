/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          accent: '#8E94F2',
          primary: '#6366F1',
          secondary: '#A5B4FC',
          text: '#4A4E69',
          mint: '#E0F2F1',
          lavender: '#F3E5F5',
          soft: '#F3F4F6',
        },
      },
    },
  },
  plugins: [],
};
