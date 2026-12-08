/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F0',
        brand: { DEFAULT: '#F2542D', dark: '#D4421E', soft: '#FFE6DD' },
        ink: { DEFAULT: '#26211F', soft: '#6B625E' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { card: '0 2px 14px rgba(38,33,31,0.07)' },
    },
  },
  plugins: [],
}
