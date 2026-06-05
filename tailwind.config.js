/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fbf7f2',
          100: '#f4eadf',
          200: '#e6d0b8',
          300: '#d4ae88',
          400: '#be895b',
          500: '#a66d3c',
          600: '#875431',
          700: '#6c4129',
          800: '#3E2723',
          900: '#261614',
        },
      },
      boxShadow: {
        soft: '0 20px 60px rgba(62, 39, 35, 0.12)',
      },
    },
  },
  plugins: [],
}
