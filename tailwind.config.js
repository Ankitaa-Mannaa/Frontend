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
      dark: '#121228ff',
      carddark: '#2b273dff',
    },
  },
},
  plugins: [require('tailwind-scrollbar-hide')],
}
