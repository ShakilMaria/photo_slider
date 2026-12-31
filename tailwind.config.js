/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      keyframes: {
        wiggle: {
          ' 100%': { transform: 'translateY(0)', filter: 'none' },
           
        }
      }
    },
  },
  plugins: [],
}

