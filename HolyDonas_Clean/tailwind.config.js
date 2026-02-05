/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F97316",
          mustard: "#EAB308",
          cream: "#FFF7ED",
        }
      },
      fontFamily: {
        oswald: ["Oswald", "sans-serif"],
      }
    },
  },
  plugins: [],
}

