/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dpwNavy: "#004071",
        dpwBlue: "#0092CF",
        dpwTeal: "#00AC6C",
        dpwOrange: "#F15922",
        dpwOlive: "#9D7E3F"
      }
    }
  },
  plugins: []
};