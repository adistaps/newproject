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
        "prolink-navy": "#1A2138",
        "prolink-blue": "#1E3A8A",
        "prolink-green": "#22C55E",
        "prolink-purple": "#8B5CF6",
      },
      fontFamily: {
        sans: ["var(--font-aptos)", "system-ui", "sans-serif"],
        accent: ["var(--font-sofia-pro)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
