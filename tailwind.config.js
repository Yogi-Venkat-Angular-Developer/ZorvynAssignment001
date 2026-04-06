/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        secondary: "#8B5CF6",
        bgDark: "#0F172A",
        card: "rgba(255,255,255,0.05)",
        border: "rgba(255,255,255,0.1)",
        income: "#22C55E",
        expense: "#EF4444",
      },
    },
  },
  plugins: [],
};