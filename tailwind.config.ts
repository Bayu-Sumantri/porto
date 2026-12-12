import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-space)", "Arial", "sans-serif"],
      },
      colors: {
        ink: "#10110f",
        muted: "#777970",
        paper: "#f4f3ee",
        lime: "#c8f169",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0,0,0,.08)",
      },
    },
  },
  plugins: [],
};
export default config;
