import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        surface: {
          DEFAULT: "hsl(var(--surface))",
          foreground: "hsl(var(--surface-foreground))"
        },
        metal: {
          warm: "hsl(var(--metal-warm))",
          cool: "hsl(var(--metal-cool))"
        }
      },
      borderRadius: {
        sm: "var(--radius-xs)",
        md: "var(--radius-sm)",
        lg: "var(--radius)",
        xl: "var(--radius-lg)"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(12, 14, 18, 0.45)",
        panel: "0 24px 64px rgba(8, 10, 14, 0.32)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.08)"
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"]
      },
      backgroundImage: {
        halo: "radial-gradient(circle at top, rgba(215, 201, 182, 0.18), transparent 42%)",
        mesh: "linear-gradient(135deg, rgba(255,255,255,0.04), transparent 40%), radial-gradient(circle at 20% 20%, rgba(204, 193, 177, 0.16), transparent 36%), radial-gradient(circle at 80% 0%, rgba(78, 82, 92, 0.22), transparent 28%)"
      },
      letterSpacing: {
        display: "-0.04em"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;
