/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: '#2D5BFF',
            hover: '#1A47E6'
          },
          secondary: {
            DEFAULT: '#9D4EDD',
            hover: '#7B3CB8'
          },
          dark: {
            bg: '#121212',
            surface: '#1E1E1E'
          },
          light: {
            bg: '#FFFFFF',
            surface: '#F8F9FA'
          }
        },
        fontFamily: {
          sans: ['Inter', 'Roboto', 'Montserrat', 'sans-serif']
        },
        borderRadius: {
          'card': '12px'
        }
      },
    },
    plugins: [],
  }