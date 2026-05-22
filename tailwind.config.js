/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#dde7ff',
          500: '#3b5fc0',
          600: '#2d4fa8',
          700: '#1e3a8a',
          800: '#172e6e',
          900: '#0f1f4a',
        },
      },
    },
  },
  plugins: [],
}
