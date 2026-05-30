import type { Config } from "tailwindcss";

/**
 * Paleta "centro de control": fondo carbon/azul muy oscuro, acento violeta/indigo.
 * Los colores por modulo se manejan como hex en src/lib/constants.ts y se aplican
 * via estilos inline (para que Tailwind no los purgue al ser dinamicos).
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0c",
        surface: "#101013",
        card: "#151519",
        elevated: "#1c1c22",
        border: "#29292f",
        hover: "#20202a",
        text: "#ededf2",
        muted: "#9b9ba8",
        faint: "#84848f", // contraste AA (>=4.5:1) sobre bg/surface/card/elevated
        brand: {
          300: "#a8c0ff",
          400: "#82a3ff",
          500: "#5b82f7",
          600: "#4368e8",
          700: "#324bb8",
          900: "#1a2350",
        },
        good: "#34d399",
        warn: "#fbbf24",
        bad: "#f87171",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.1rem",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "scale-in": "scale-in 0.18s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
