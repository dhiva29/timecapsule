/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f7f3ea",
        card: "#efe7d6",
        ink: "#2d3035",
        muted: "#60656f",
        action: "#4f6988",
        borderSoft: "#ded4c2",
      },
      boxShadow: {
        soft: "0 6px 20px rgba(60, 45, 20, 0.08)",
      },
      fontFamily: {
        serif: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        body: ["Charter", "Cambria", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
