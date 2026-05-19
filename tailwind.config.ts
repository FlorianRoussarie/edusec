import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: "#D97706",
        background: "#F8FAFC",
        border: "#D9E2EC",
        brand: {
          DEFAULT: "#0F766E",
          dark: "#0B5F59",
          light: "#CCFBF1",
        },
        ink: {
          50: "#F8FAFC",
          100: "#EEF2F7",
          600: "#667085",
          700: "#344054",
          800: "#1D2939",
          950: "#172033",
        },
        mist: "#F1F5F9",
      },
      boxShadow: {
        soft: "0 18px 48px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
