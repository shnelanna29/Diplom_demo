/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["\"Rubik\"", "system-ui", "sans-serif"],
        body: ["\"Manrope\"", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f4f7ff",
          100: "#e6eeff",
          200: "#c8d9ff",
          300: "#a2bdff",
          400: "#7a9cff",
          500: "#5b79ff",
          600: "#4556ff",
          700: "#3640f0",
          800: "#2c33c2",
          900: "#262f99"
        }
      },
      boxShadow: {
        glow: "0 15px 40px rgba(91, 121, 255, 0.25)"
      }
    }
  },
  plugins: []
};
