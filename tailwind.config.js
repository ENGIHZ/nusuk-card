/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Nusuk Card design tokens
        ink: {
          DEFAULT: "#14141C",
          soft: "#1F1F2B",
        },
        paper: "#FAF9F5",
        stone: {
          DEFAULT: "#E8E4DC",
          dark: "#D8D3C8",
        },
        slate: {
          DEFAULT: "#6B6B76",
          light: "#9C9CA6",
        },
        bronze: {
          DEFAULT: "#B08D57",
          light: "#D4B483",
          dark: "#8C6D3F",
        },
        emerald: {
          DEFAULT: "#1F6F54",
          light: "#2E8B6B",
          soft: "#E5F0EB",
        },
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(20, 20, 28, 0.06), 0 1px 2px -1px rgba(20, 20, 28, 0.04)",
        card: "0 8px 30px -8px rgba(20, 20, 28, 0.12), 0 2px 8px -2px rgba(20, 20, 28, 0.06)",
        lifted: "0 20px 50px -12px rgba(20, 20, 28, 0.18)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.4s ease-out both",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
