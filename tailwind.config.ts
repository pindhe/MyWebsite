import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#F2CA46",
          hover: "#E2B82E",
          deep: "#9A7408",
          muted: "rgba(242, 202, 70, 0.14)",
        },
        obsidian: {
          DEFAULT: "#000000",
          dark: "#111111",
          card: "#1A1A1A",
          border: "#2A2A2A",
        },
        ink: {
          DEFAULT: "#171717",
          secondary: "#777777",
        },
        light: {
          gray: "#F5F5F5",
          border: "#E5E5E5",
        },
        status: {
          success: "#16A34A",
          error: "#DC2626",
          warning: "#F2CA46",
        },
        /* Legacy aliases mapped to the Black + White + Gold system */
        purple: {
          DEFAULT: "#F2CA46",
          light: "#F2CA46",
          bright: "#E2B82E",
        },
        surface: {
          DEFAULT: "#111111",
          deep: "#000000",
          card: "#1A1A1A",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        heading: ["Poppins", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        display: ["Poppins", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(242,202,70,0.10), transparent), linear-gradient(180deg, #000000 0%, #111111 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
      },
      boxShadow: {
        glow: "0 10px 30px rgba(242, 202, 70, 0.22)",
        "glow-blue": "0 10px 30px rgba(0, 0, 0, 0.25)",
        glass: "0 8px 30px rgba(0, 0, 0, 0.08)",
        card: "0 4px 24px rgba(0, 0, 0, 0.06)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
