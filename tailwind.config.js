/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "disney-blue": "#032541",
        "disney-white": "#FFFFFF",
        "disney-dark": "#0D0D0D",
      },
    },
  },
  plugins: [],
};
