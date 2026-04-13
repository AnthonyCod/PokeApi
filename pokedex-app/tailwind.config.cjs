/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  safelist: [
    { pattern: /bg-(red|blue|green|yellow|pink|cyan|indigo|gray|orange|purple|amber|emerald|lime|stone|rose|teal|sky|slate)-(400|500|600|700|800|900)/ },
    { pattern: /text-(white|black)/ },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
