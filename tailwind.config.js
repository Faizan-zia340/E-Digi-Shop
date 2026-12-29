/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: { colors: { accent: '#EAA400', ink: '#3A0F24', paper: '#F4F6F7', ice: '#DDE2E6' } },
  },
  plugins: [],
}