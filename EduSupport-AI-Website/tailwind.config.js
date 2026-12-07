/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#c0d1e8',
          300: '#95b3d8',
          400: '#668dc4',
          500: '#436eae',
          600: '#345691',
          700: '#2c4676',
          800: '#283d62',
          900: '#1e2f4d',
          950: '#141e33',
        },
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(20, 30, 51, 0.06), 0 8px 24px rgba(20, 30, 51, 0.06)',
        'card-hover': '0 4px 12px rgba(20, 30, 51, 0.1), 0 16px 40px rgba(20, 30, 51, 0.1)',
      },
    },
  },
  plugins: [],
};
