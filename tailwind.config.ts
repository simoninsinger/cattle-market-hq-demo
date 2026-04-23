import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f1419",
        bg2: "#121820",
        surface: "rgba(255,255,255,0.04)",
        surface2: "rgba(255,255,255,0.06)",
        lime: "#abff02",
        "lime-dim": "rgba(171,255,2,0.45)",
        "lime-ghost": "rgba(171,255,2,0.08)",
        border: "rgba(171,255,2,0.10)",
        "border-soft": "rgba(255,255,255,0.06)",
        text: "#e8f0e8",
        muted: "rgba(232,240,232,0.45)",
        mute2: "rgba(232,240,232,0.25)",
        danger: "#ff5c5c",
        warn: "#ffb547",
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        "2xs": ["10px", { lineHeight: "14px" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        wider2: "0.15em",
      },
      maxWidth: {
        wrap: "1200px",
      },
      borderRadius: {
        card: "14px",
        chip: "6px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(171,255,2,0.2), 0 10px 40px -10px rgba(171,255,2,0.15)",
      },
      keyframes: {
        pulseDot: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.6s ease-in-out infinite",
        riseIn: "riseIn 400ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
