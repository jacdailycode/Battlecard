import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0b0d12",
          card: "#11151c",
          soft: "#0f1320",
        },
        accent: {
          from: "#8b5cf6", // violet
          to: "#06b6d4",   // cyan
        }
      },
      boxShadow: {
        glass: "0 8px 30px rgba(0,0,0,0.35)",
      },
      backgroundImage: {
        "glass": "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        "hero": "radial-gradient(1000px 500px at 0% 0%, #1f2a44 0%, transparent 60%), radial-gradient(800px 400px at 100% 0%, #3e1f47 0%, transparent 60%)"
      }
    },
  },
  plugins: [require("@tailwindcss/forms")],
}
export default config
