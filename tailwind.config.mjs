/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,md,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        canvas: '#FAF8F5', surface: '#F3EFEA', line: '#E6DFD5', 'line-strong': '#CDBFB0',
        copper: { DEFAULT: '#BC643D', cta: '#A9552F', hover: '#8F4627', tint: '#F6E7DE' },
        gold: { DEFAULT: '#D4943E', ink: '#8A6326', tint: '#F8EEDC' },
        charcoal: '#4C4540', 'charcoal-soft': '#5D4F47',
        ink: { DEFAULT: '#1E1C1A', body: '#4A4642', muted: '#5E5852' },
      },
      maxWidth: { container: '1760px' },   // every section's content width; side padding: px-6 / lg:px-10 / xl:px-14 / 2xl:px-16
    },
  },
};
