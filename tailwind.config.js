/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      colors: {
        ink: "#090b12",
        panel: "#111521",
        line: "#252b3a",
        accent: "#9b8cff",
        mint: "#76e6c2",
      },
      boxShadow: {
        glow: "0 0 70px rgba(155,140,255,.14)",
      },
    },
  },
  plugins: [],
};
