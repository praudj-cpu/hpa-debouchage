/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef7ff",
          100: "#d9ecff",
          200: "#bcdcff",
          300: "#8ec5ff",
          400: "#59a4ff",
          500: "#2f7fff",
          600: "#1561f5",
          700: "#0f4ce0",
          800: "#143fb3",
          900: "#173a8c",
          950: "#102458",
        },
        ink: {
          50:  "#f7f8fa",
          100: "#eef0f4",
          200: "#dde0e8",
          300: "#bcc1cf",
          400: "#8b93a8",
          500: "#5e6680",
          600: "#454c63",
          700: "#363c50",
          800: "#252a39",
          900: "#161a26",
        },
        accent: {
          500: "#10b981",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        soft: "0 6px 24px -10px rgb(15 23 42 / 0.10)",
        elev: "0 20px 60px -20px rgb(15 23 42 / 0.18)",
      },
      maxWidth: { content: "72rem" },
    },
  },
  plugins: [],
};
