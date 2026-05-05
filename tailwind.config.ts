import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#eef0f4",
        "bg-card": "#ffffff",
        "bg-card2": "#f4f5f8",
        accent: "#1e2d5a",
        "accent-light": "#2d4080",
        green: "#16a34a",
        text: "#111827",
        "text-muted": "#6b7280",
      },
      fontFamily: {
        sans: ["Geist", "sans-serif"],
        serif: ["Instrument Serif", "serif"],
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)",
        md: "0 4px 16px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.06)",
        lg: "0 8px 32px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08)",
        icon: "0 8px 28px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.10)",
      },
    },
  },
  plugins: [],
};
export default config;
