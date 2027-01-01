/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      screens: {
        // Wide enough for the name, the 3D scene and the copy to share one view.
        stage: { raw: "(min-width: 1024px) and (min-aspect-ratio: 31/20)" },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans Variable", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        wall: "#94A3B7", // backdrop colour of the portrait photo
        ink: "#131C33",
        paper: "#F4F7FB",
        lamp: "#F7B733",
        rug: "#2F4F96",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
