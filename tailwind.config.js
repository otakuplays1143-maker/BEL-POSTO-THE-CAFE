/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5E6D3',
        coffee: '#4A3B32',
        latte: '#8D6E63',
        taupe: '#D7CCC8',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
