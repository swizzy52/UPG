/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0056b3',
        secondary: '#ff6600',
        dark: '#333333',
        light: '#f8f9fa',
        gray: '#6c757d',
      }
    },
  },
  plugins: [],
}