/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#b20112',
        'primary-dark': '#8a0009',
        sidebar: '#1a1c1c',
        'sidebar-hover': '#2f3131',
      },
    },
  },
  plugins: [],
}
