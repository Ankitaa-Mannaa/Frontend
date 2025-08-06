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
      light: '#f6f7fb',
      dark: '#0f0f1c',
    },
  },
},
  plugins: [require('tailwind-scrollbar-hide')],
}
