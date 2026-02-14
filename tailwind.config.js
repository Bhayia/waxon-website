/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./main.js"],
  theme: {
    extend: {
      colors: {
        waxon: {
          bg: "#0f2414",
          accent: "#00ff40",
          text: "#8dce9d",
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
