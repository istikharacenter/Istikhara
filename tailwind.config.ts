import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: "#064E3B",
          deep: "#043327",
          light: "#0E7C5A",
        },
        gold: {
          DEFAULT: "#D97706",
          light: "#F2C14E",
          soft: "#F5D890",
        },
        ivory: "#FDFBF7",
        charcoal: "#1F2937",
      },
      fontFamily: {
        display: ["var(--font-amiri)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      backgroundImage: {
        "emerald-glow":
          "radial-gradient(circle at 50% 0%, rgba(14,124,90,0.35), rgba(6,78,59,0) 60%)",
        "gold-glow":
          "radial-gradient(circle, rgba(217,119,6,0.25), rgba(217,119,6,0) 70%)",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(217,119,6,0.35), 0 8px 30px -8px rgba(6,78,59,0.35)",
        "gold-lg":
          "0 0 0 1px rgba(217,119,6,0.4), 0 20px 60px -15px rgba(6,78,59,0.45)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(6,78,59,0.45)" },
          "70%": { boxShadow: "0 0 0 14px rgba(6,78,59,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(6,78,59,0)" },
        },
      },
      animation: {
        shimmer: "shimmer 3.5s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
