/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: '#2A060B',
          900: '#3D0910',
          850: '#4A0C14',
          800: '#58101A',
          700: '#731724',
          600: '#8F1E2E',
        },
        gold: {
          100: '#FDF8EC',
          200: '#F9ECC7',
          300: '#F3DB98',
          400: '#E7C769',
          500: '#D4AF37', // Temple Gold
          600: '#BA9422',
          700: '#947214',
          800: '#6E520E',
        },
        ivory: {
          50: '#FCFAF7',
          100: '#F8F4EE',
          200: '#F0EAE1',
          300: '#E4DDD2',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
