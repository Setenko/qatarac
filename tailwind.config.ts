import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102A43', blue: '#1479C9', sky: '#28A9E0',
        orange: '#F5A623', ink: '#202A35', mist: '#F2F5F8',
      },
      fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'] },
    },
  },
  plugins: [],
};

export default config;
