/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F5',
        champagne: '#EADBC8',
        sand: '#F3EBE1',
        taupe: '#8B7B6E',
        espresso: '#3A2620',
        gold: '#B89B5E',
        burgundy: '#7A0E28',
        rose: '#D9A3B0',
      },
      fontFamily: {
        // headings, product names, prices
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // footer wordmark only
        script: ['Allura', '"Snell Roundhand"', 'cursive'],
        // body text, buttons, labels
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
