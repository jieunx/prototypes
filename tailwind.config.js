/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'google-blue': '#1a73e8',
        'google-grey': '#f8f9fa',
        'google-border': '#dadce0',
        'google-text': '#202124',
        'google-text-secondary': '#5f6368',
      },
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
