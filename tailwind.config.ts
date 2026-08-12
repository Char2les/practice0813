import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#131313",
        panel: "#1c1b1b",
        panelStrong: "#2a2a2a",
        panelMuted: "#353535",
        orange: "#ff6b35",
        orangeSoft: "#ffb59d",
        yellow: "#f7b801",
        text: "#e5e2e1",
        textSoft: "#e1bfb5"
      },
      boxShadow: {
        hard: "0 4px 0 #0a0a0a",
        insetGlow: "inset 0 0 0 1px rgba(247,184,1,0.18), inset 0 0 28px rgba(247,184,1,0.08)"
      },
      borderRadius: {
        xl2: "1.5rem"
      }
    }
  },
  plugins: []
};

export default config;
