import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#09090b",
        line: "#27272a",
        cyan: { DEFAULT: "#06b6d4" },
        emerald: { DEFAULT: "#10b981" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#d4d4d8",
            "--tw-prose-headings": "#fafafa",
            "--tw-prose-links": "#06b6d4",
            "--tw-prose-bold": "#fafafa",
            "--tw-prose-code": "#10b981",
            "--tw-prose-quotes": "#a1a1aa",
            "--tw-prose-hr": "#27272a",
            "--tw-prose-bullets": "#52525b",
            "--tw-prose-counters": "#71717a",
            "code::before": { content: '""' },
            "code::after": { content: '""' },
          },
        },
      },
    },
  },
  plugins: [typography],
};
export default config;
