/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: { galaxy: "#0b1220" },
      fontFamily: { display: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
