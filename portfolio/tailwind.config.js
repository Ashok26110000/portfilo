/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: {
          950: "#070B14",
          900: "#0A0F1C",
          800: "#0F1626",
          700: "#151E33",
          600: "#1C2740",
        },
        ink: {
          100: "#EAEDF6",
          300: "#B7C0D6",
          500: "#7C87A3",
          700: "#4A5470",
        },
        accent: {
          DEFAULT: "#4F7CFF",
          light: "#7DA0FF",
          dark: "#2F5CDB",
        },
        cyan: {
          DEFAULT: "#22D3EE",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(79,124,255,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(34,211,238,0.12), transparent 35%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(79,124,255,0.15), 0 8px 30px rgba(79,124,255,0.15)",
        "glow-lg": "0 0 40px rgba(79,124,255,0.25)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};
