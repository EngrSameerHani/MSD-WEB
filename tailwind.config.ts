import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        navy: {
          DEFAULT: "#0B1F3F",
          deep: "#102A56",
          light: "#1A3A6B",
        },
        gold: {
          DEFAULT: "#C9A24B",
          light: "#E6C77A",
          hover: "#B58F3C",
          dark: "#A07830",
        },
        ivory: "#FAF7F0",
        "body-text": "#1F2937",
        "muted-text": "#6B7280",
        "wa-green": "#25D366",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E6C77A 0%, #C9A24B 100%)",
        "navy-gradient": "linear-gradient(135deg, #0B1F3F 0%, #102A56 100%)",
        "hero-overlay":
          "linear-gradient(to right, rgba(11,31,63,0.92) 0%, rgba(16,42,86,0.75) 60%, rgba(11,31,63,0.3) 100%)",
      },
      boxShadow: {
        card: "0 2px 20px rgba(11,31,63,0.08)",
        "card-hover": "0 12px 40px rgba(11,31,63,0.18)",
        gold: "0 4px 20px rgba(201,162,75,0.35)",
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
      },
      maxWidth: {
        container: "1280px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
