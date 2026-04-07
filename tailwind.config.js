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
      opacity: {
        8: '0.08',
        12: '0.12',
        14: '0.14',
        16: '0.16',
        18: '0.18',
        24: '0.24',
        32: '0.32',
        35: '0.35',
        45: '0.45',
        48: '0.48',
        58: '0.58',
        62: '0.62',
        66: '0.66',
        68: '0.68',
        72: '0.72',
        74: '0.74',
        76: '0.76',
        78: '0.78',
        82: '0.82',
        84: '0.84',
        86: '0.86',
        88: '0.88',
        92: '0.92',
        94: '0.94',
        96: '0.96',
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
