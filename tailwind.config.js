/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] },
    colors: { ink: '#172554', brand: '#3157E8', coral: '#FF765E', mango: '#FFB84D', lilac: '#8B7CF6' },
    boxShadow: { soft: '0 16px 50px rgba(23,37,84,.09)' }
  }},
  plugins: []
}
