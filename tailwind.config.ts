import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#111827",
        ocean: "#0e7490",
        pine: "#0b3b43",
        coral: "#e56f5d",
        porcelain: "#f7f8f6",
        champagne: "#f1d29b"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(14, 116, 144, 0.18)",
        soft: "0 18px 60px rgba(17, 24, 39, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
