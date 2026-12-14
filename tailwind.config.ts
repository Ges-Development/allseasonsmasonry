import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // Warm stone palette matching the previous Sanity frontend
          charcoal: '#292524',
          'charcoal-light': '#44403c',
          brick: '#b5482a',
          'brick-dark': '#8f3f1f',
          stone: '#f5f1ec',
          cream: '#faf7f3',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
