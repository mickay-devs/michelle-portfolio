/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          powder: 'rgb(var(--color-border) / <alpha-value>)',
          soft: 'rgb(var(--color-soft) / <alpha-value>)',
          ice: 'rgb(var(--color-soft) / <alpha-value>)',
          cloud: 'rgb(var(--color-page) / <alpha-value>)',
          ink: 'rgb(var(--color-text) / <alpha-value>)',
          muted: 'rgb(var(--color-muted) / <alpha-value>)',
          accent: 'rgb(var(--color-accent) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          'on-primary': 'rgb(var(--color-on-primary) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        body: ['Geist', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        mono: ['Geist', 'sans-serif'],
      },
      screens: {
        mobile: '700px',
        tablet: '1050px',
      },
    },
  },
  plugins: [],
}
