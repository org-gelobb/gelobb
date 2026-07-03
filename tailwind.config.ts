import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        glacier: {
          950: "#081525",
          900: "#0B2545",
          700: "#123A6B",
          500: "#2EC4B6",
          300: "#8ECAE6",
          100: "#E6F3F7",
          50: "#F7FAFC",
        },
        frost: "#13293D",
        steel: "#6B7A8F",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
export default config;
