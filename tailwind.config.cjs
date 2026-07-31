/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#fdf8f5',
          100: '#f2e5de',
          200: '#e3c6b9',
          300: '#d4a78f',
          400: '#c5886c',
          500: '#b56a4b',
          600: '#a1523b',
          700: '#8c462f',
          800: '#773923',
          900: '#5c281a'
        },
        gold: {
          50:  '#fff9e6',
          100: '#ffedcc',
          200: '#ffe099',
          300: '#ffd266',
          400: '#ffbf33',
          500: '#ffac00',
          600: '#e69900',
          700: '#bf8000',
          800: '#996600',
          900: '#704d00'
        },
        cream: '#faf5f0'   // blanc cassé
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        title: ['Montserrat', 'sans-serif']
      },
      boxShadow: {
        card: '0 8px 20px rgba(0,0,0,0.07)',
        cardHover: '0 12px 28px rgba(0,0,0,0.12)'
      }
    }
  },
  plugins: []
};
