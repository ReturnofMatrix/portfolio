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
          fuchsia: "#fb7185",
          lime: "#a3e635",
          amber: "#fbbf24",
        },
      },
      boxShadow: {
        glowCyan: "0 0 0 1px rgba(34,211,238,0.22), 0 18px 60px rgba(34,211,238,0.10)",
        glowViolet: "0 0 0 1px rgba(167,139,250,0.20), 0 18px 60px rgba(167,139,250,0.10)",
      },
    },
  },
  plugins: [],
};
