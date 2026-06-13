import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
        barlow: ['Barlow', 'sans-serif'],
      },
      colors: {
        brand: '#FD3C22',
        accent: '#1A6EBF',
        cream: '#f2ede6',
        dark: '#1a1a1a',
      },
    },
  },
  plugins: [],
}
export default config
