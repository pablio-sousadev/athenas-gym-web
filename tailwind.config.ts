import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        petrol: {
          950: 'oklch(0.16 0.032 214 / <alpha-value>)',
          900: 'oklch(0.21 0.045 212 / <alpha-value>)',
          800: 'oklch(0.27 0.056 210 / <alpha-value>)',
          700: 'oklch(0.34 0.068 208 / <alpha-value>)',
        },
        volt: {
          DEFAULT: 'oklch(0.75 0.145 112 / <alpha-value>)',
          hover: 'oklch(0.80 0.155 112 / <alpha-value>)',
          soft: 'oklch(0.92 0.065 112 / <alpha-value>)',
          ink: 'oklch(0.17 0.035 212 / <alpha-value>)',
        },
        mineral: {
          50: 'oklch(0.975 0.006 196 / <alpha-value>)',
          100: 'oklch(0.945 0.009 198 / <alpha-value>)',
          200: 'oklch(0.885 0.012 200 / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'oklch(0.19 0.025 212 / <alpha-value>)',
          muted: 'oklch(0.43 0.024 210 / <alpha-value>)',
          light: 'oklch(0.95 0.008 196 / <alpha-value>)',
          'light-muted': 'oklch(0.76 0.018 202 / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      borderRadius: {
        none: '0px',
        sm: '4px',
        DEFAULT: '8px',
        md: '10px',
        lg: '14px',
        xl: '18px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
