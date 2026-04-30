import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0a0a0a",
          deep: "#000000",
          soft: "#141414",
          line: "#1f1f1f",
        },
        bone: {
          DEFAULT: "#f5f5f5",
          dim: "#a8a8a8",
        },
        neon: {
          DEFAULT: "#9EFF00",
          soft: "#7ad400",
          glow: "rgba(158,255,0,0.45)",
        },
        skyline: {
          DEFAULT: "#1f6feb",
          soft: "#3b8bff",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(158,255,0,0.4), 0 10px 40px -10px rgba(158,255,0,0.45)",
        card: "0 25px 60px -20px rgba(0,0,0,0.7)",
      },
      keyframes: {
        "shine-sweep": {
          "0%": { transform: "translateX(-150%) skewX(-20deg)" },
          "100%": { transform: "translateX(250%) skewX(-20deg)" },
        },
        "rise": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "ppf-reveal": {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        "pulse-ring": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(158,255,0,0.5)" },
          "50%": { boxShadow: "0 0 0 16px rgba(158,255,0,0)" },
        },
      },
      animation: {
        "shine-sweep": "shine-sweep 2.4s ease-in-out infinite",
        "rise": "rise 0.7s ease-out both",
        "ppf-reveal": "ppf-reveal 2.5s ease-in-out forwards",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
