/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vérifie bien l'orthographe : cosyYellow
        cosyYellow: '#FFB800',
        cosyBlack: '#1A1A1A',
        cosyGray: {
          light: '#F8F8F8',
          dark: '#666666',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}