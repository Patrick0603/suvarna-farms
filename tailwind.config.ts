import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Suvarna brand palette — earthy luxury
        turmeric: {
          50:  '#FBF6E9',
          100: '#F6EBC8',
          200: '#EDD893',
          300: '#E3C25B',
          400: '#D4A92B',
          500: '#B8881A', // primary turmeric
          600: '#946811',
          700: '#704B0C',
          800: '#4D3308',
          900: '#2C1D04',
        },
        forest: {
          50:  '#F2F5F0',
          100: '#DDE5D7',
          200: '#BBC9B0',
          300: '#94AC86',
          400: '#6D8F5E',
          500: '#4A6F3B',
          600: '#385729',
          700: '#283F1C',
          800: '#1A2A11',
          900: '#0E1808',
        },
        cream: {
          50:  '#FDFBF5',
          100: '#F9F4E8',
          200: '#F2E9D2',
          300: '#E8D9B0',
          400: '#D8C28A',
        },
        earth: {
          50:  '#F5F0EA',
          100: '#E5D9C9',
          200: '#C9B294',
          300: '#A88B65',
          400: '#86683F',
          500: '#5E4828',
          600: '#3F2F19',
          700: '#241A0C',
        },
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
