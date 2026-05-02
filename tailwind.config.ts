import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18201f",
        muted: "#63706d",
        line: "#dfe7e4",
        panel: "#f6f8f7",
        teal: "#0f766e"
      },
      boxShadow: {
        soft: "0 20px 55px rgba(24, 32, 31, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
