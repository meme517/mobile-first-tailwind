/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",          // include main html file
    "./src/**/*.{js,jsx,ts,tsx}" // include all js/jsx files
  ],
  theme: {
    extend: {},  // you can extend colors, fonts, spacing here
  },
  plugins: [],
};
