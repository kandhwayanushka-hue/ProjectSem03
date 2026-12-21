/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Poppins"', 'sans-serif'],
      },
      colors: {
        coop: {
          dark: '#1a1a2e',
          DEFAULT: '#16213e',
          light: '#b2b2b2',
          accent: '#e94560',
        }
      }
    },
  },
  plugins: [],
}