/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./www/**/*.html', './www/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
};
