import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#F6F8FB",
        border: "#DDE6EA",
        brand: {
          DEFAULT: "#2D6C7C",
          dark: "#173F4A",
          light: "#BEE7DF",
        },
        ink: {
          50: "#F8FAFC",
          100: "#EEF3F6",
          600: "#667085",
          700: "#354052",
          800: "#222B3A",
          950: "#141A25",
        },
        mist: "#F1F5F9",
        rose: "#D96C7A",
        sky: "#7FB3D5",
        sun: "#EC7D5B",
      },
      boxShadow: {
        panel: "0 26px 70px rgba(20, 26, 37, 0.14)",
        soft: "0 18px 48px rgba(20, 26, 37, 0.08)",
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
