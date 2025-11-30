/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}", // 👈 THIS IS CRITICAL
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af', // Academic Blue
        secondary: '#f59e0b', // Accent
      }
    },
  },
  plugins: [],
}
