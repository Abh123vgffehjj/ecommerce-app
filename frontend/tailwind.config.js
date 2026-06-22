/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eefcfa',
          100: '#d2f6f1',
          200: '#a6ede2',
          300: '#6fdccc',
          400: '#3cc2b0',
          500: '#1aa394',
          600: '#0f766e', // primary teal
          700: '#0c5f59',
          800: '#0d4c47',
          900: '#0d3f3c',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316', // CTA coral-orange
          600: '#ea580c',
          700: '#c2410c',
        },
      },
      boxShadow: {
        card: '0 2px 10px -2px rgba(15, 118, 110, 0.12)',
      },
    },
  },
  plugins: [],
};
