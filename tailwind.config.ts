import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F2E22",
        forest: "#164232",
        leaf: "#2C7A57",
        mint: "#DDEFE5",
        surface: "#F8FAF9",
        line: "#DCE5E0",
        muted: "#5B6F66",
        amber: { DEFAULT: "#B7791F", soft: "#FFF4E0", line: "#F0D9AE" },
        rose: { DEFAULT: "#C4604A", soft: "#FBEAE5" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,46,34,.06), 0 10px 28px -14px rgba(15,46,34,.20)",
      },
    },
  },
  plugins: [],
};
export default config;
