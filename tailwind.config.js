/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#111111',
          900: '#166534',
          800: '#15803d',
          700: '#22c55e',
          600: '#86efac',
          500: '#dcfce7',
        },
        sand: {
          100: '#ffffff',
          200: '#f5f5f5',
          300: '#ff7a00',
          400: '#ea580c',
        },
      },
      boxShadow: {
        soft: '0 18px 45px rgba(17, 17, 17, 0.08)',
        float: '0 24px 60px rgba(22, 101, 52, 0.18)',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      screens: {
        xs: '360px',
        phone: '390px',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at top, rgba(34, 197, 94, 0.12), transparent 34%), linear-gradient(180deg, #fafdfa 0%, #f5f5f5 54%, #eef8ef 100%)',
      },
    },
  },
  plugins: [],
};
