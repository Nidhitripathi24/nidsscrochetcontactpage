/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'crochet-pink': '#FF6B9C', // The pink from the "How It's Made" logo
        'crochet-bg': '#FFFBF0',   // The soft off-white background
        'crochet-dark': '#2D1B4E', // The dark footer color
      },
      fontFamily: {
        cursive: ['"Pacifico"', 'cursive'], 
      }
    },
  },
  plugins: [],
}