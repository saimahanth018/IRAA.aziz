/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#6A1E2C',
          dark: '#4A1420',
        },
        gold: {
          DEFAULT: '#C6A75E',
          light: '#D4B976',
          dark: '#A68B4A',
        },
        cream: '#F5EFE6',
        charcoal: '#1C1C1C',
        teal: {
          DEFAULT: '#1F3A3A',
          light: '#2A4D4D',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      lineHeight: {
        relaxed: '1.6',
      },
    },
  },
  plugins: [],
};
