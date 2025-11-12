/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': {
          900: '#0f172a',
          800: '#1e293b',
        },
      },
    },
  },
  plugins: [],
}
