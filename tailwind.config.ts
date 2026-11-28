import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ground: "#fffdf5",
        surface: "#f5f5f5",
        card: "#ffffff",
        ink: "#000000",
        muted: "#737373",
        accent: "#000000",
        "accent-ink": "#ffffff",
        line: "#e5e5e5",
        "brut-yellow": "#ffdc58",
        "brut-pink": "#ff90e8",
        "brut-blue": "#a6faff",
        "brut-green": "#a3e635",
        "brut-orange": "#ff6b35",
      },
      fontFamily: {
        display: ['"Pixelify Sans"', "system-ui", "sans-serif"],
        sans: ['"Pixelify Sans"', "system-ui", "sans-serif"],
        mono: ['"Pixelify Sans"', "ui-monospace", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
