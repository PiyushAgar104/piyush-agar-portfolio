/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16131B",
        coal: "#1D1926",
        bone: "#F2EBDD",
        signal: "#FF5A1F",
        grape: "#7B5CFF",
        magenta: "#FF4D8D",
        bolt: "#2E5BFF",
        smoke: "#8A857B",
      },
      fontFamily: {
        display: ["Anton", "Impact", "sans-serif"],
        serifit: ["Fraunces", "Georgia", "serif"],
        sans: ["Archivo", "Helvetica", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
