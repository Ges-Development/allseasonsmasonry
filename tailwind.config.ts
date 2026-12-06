import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          charcoal: '#1f2933',
          'charcoal-light': '#323f4b',
          brick: '#b4532a',
          'brick-dark': '#8f3f1f',
          stone: '#e8e2d9',
        },
      },
    },
  },
  plugins: [],
};

export default config;
