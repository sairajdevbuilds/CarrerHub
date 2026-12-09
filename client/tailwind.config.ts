import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B1F45',
          blue: '#2563EB',
          sky: '#38BDF8',
          light: '#F4F8FF',
          ink: '#0F172A',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Inter"',
          '"Noto Sans Devanagari"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(11, 31, 69, 0.06), 0 2px 6px -1px rgba(11, 31, 69, 0.04)',
        elevated: '0 14px 36px -6px rgba(11, 31, 69, 0.12), 0 4px 12px -2px rgba(37, 99, 235, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
