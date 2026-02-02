/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "neon-blue": "#35d6ff",
        "neon-green": "#43ff95",
        "neon-purple": "#7a5cff",
        "deep-black": "#05060a"
      },
      boxShadow: {
        glow: "0 0 25px rgba(53, 214, 255, 0.35)",
        "glow-green": "0 0 20px rgba(67, 255, 149, 0.45)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at top, rgba(53, 214, 255, 0.12), transparent 45%)"
      }
    }
  },
  plugins: []
};
