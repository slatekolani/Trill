/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.tsx',
    './resources/**/*.ts',
    './resources/**/*.jsx',
    './resources/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#faf8f2',
          100: '#f4eedd',
          200: '#e8dbb6',
          300: '#d9c28a',
          400: '#c9a961',
          500: '#b8914a',
          600: '#9c753a',
          700: '#7d5c30',
          800: '#614827',
          900: '#4b381f',
        },
        navy: {
          50:  '#f7f5f4',
          100: '#ece7e5',
          200: '#d5cbc8',
          300: '#b3a29d',
          400: '#8d746e',
          500: '#6f544e',
          600: '#593f3a',
          700: '#472f2b',
          800: '#37231f',
          900: '#271713',
          950: '#1b0f0c',
        },
      },
      fontFamily: {
        serif: ['"Poppins"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans:  ['"Roboto"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
