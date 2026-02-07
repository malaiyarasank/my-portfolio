/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#22d3ee",
          600: "#0ea5e9",
          700: "#0369a1"
        }
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "SF Pro Text", "Inter", "sans-serif"]
      },
      backdropBlur: {
        xs: "2px"
      },
      boxShadow: {
        "soft-glass": "0 18px 60px rgba(15,23,42,0.85)"
      }
    }
  },
  plugins: []
};

