/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
  extend: {
    colors: {
      light: '#dde0ebff',
      dark: '#100C25',
      carddark: '#2b273dff',
      font: '#1C0A6B',

    },
  },
},
  plugins: [require('tailwind-scrollbar-hide')],
}
