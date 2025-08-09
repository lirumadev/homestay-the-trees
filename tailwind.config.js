/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f9f7f4',
          100: '#f0ebe2',
          200: '#e6d5c3',
          300: '#d4b896',
          400: '#c19767',
          500: '#b07f4a',
          600: '#9d6c3c',
          700: '#835634',
          800: '#6b4731',
          900: '#593c2a',
        },
        accent: {
          50: '#f8f6f2',
          100: '#ede7dd',
          200: '#dccfbb',
          300: '#c6b093',
          400: '#b5936f',
          500: '#a4825a',
          600: '#97724e',
          700: '#7e5d43',
          800: '#664d39',
          900: '#544030',
        },
        earth: {
          50: '#faf9f7',
          100: '#f2f0eb',
          200: '#e8e3d9',
          300: '#d8cfc0',
          400: '#c4b6a0',
          500: '#afa084',
          600: '#9b8c6f',
          700: '#827560',
          800: '#6c6252',
          900: '#595044',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'display': ['DM Serif Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'body': ['Lato', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}