
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        hotaxRed: "#e4002b",
        hotaxBlue: "#0a3a60"
      },
      borderRadius: { '2xl': '1rem' }
    },
  },
  plugins: [],
};
