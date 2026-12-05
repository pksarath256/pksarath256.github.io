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
        parchment: {
          50: "#FDFBF7",
          100: "#FAF7F2",
          200: "#F3EDE2",
          300: "#E8DFD1",
          400: "#D5C8B4",
        },
        terracotta: {
          50: "#FDF5F2",
          100: "#F9E7DF",
          500: "#DC6C43",
          600: "#C85A32",
          700: "#A54422",
        },
        sage: {
          50: "#F4F7F2",
          100: "#E7EFE4",
          200: "#DCE3D8",
          300: "#B8C7B2",
          600: "#4A6B50",
          700: "#3A5A40",
          800: "#2C4430",
        },
        charcoal: {
          400: "#71717A",
          500: "#52525B",
          600: "#52525B",
          700: "#3F3F46",
          800: "#27272A",
          900: "#18181B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        editorial: "0 12px 40px -15px rgba(24, 24, 27, 0.08)",
        "editorial-hover": "0 20px 50px -15px rgba(200, 90, 50, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
