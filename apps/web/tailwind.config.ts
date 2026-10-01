import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F8F0F1',
        surface: '#F1DDE1',
        heading: '#2F292B',
        text: '#3E3538',
        secondary: '#8D777E',
        accent: '#C96F8D',
      },
      fontFamily: {
        heading: ['"Bodoni Moda"', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
