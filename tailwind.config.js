/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0f0f14",
          card: "#16161f",
          border: "#2a2a3a",
        },
        accent: {
          cyan: "#22d3ee",
          violet: "#a78bfa",
        },
      },
    },
  },
  plugins: [],
};
