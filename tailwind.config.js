/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00B4D8',
        secondary: '#0077B6',
        accent: '#FFB703',
        dark: '#1A1A1A',
        light: '#F8F9FA',
        sage: '#A8B5A2',
        sand: '#EDE8E0',
        'off-white': '#F8F7F4',
        charcoal: '#3A3A3A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
