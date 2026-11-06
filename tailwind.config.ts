import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        surface: "var(--surface)",
        elevated: "var(--elevated)",
        line: "var(--line)",
        muted: "var(--muted)",
        brand: "rgb(var(--brand-rgb) / <alpha-value>)",
        action: "rgb(var(--action-rgb) / <alpha-value>)",
        "on-action": "var(--on-action)",
      },
      boxShadow: { soft: "0 16px 36px rgba(0,0,0,.12)" },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
};

export default config;
