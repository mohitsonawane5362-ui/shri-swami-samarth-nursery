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
        forest: "#24563B",
        leaf: "#568C55",
        sage: "#E8F0E5",
        cream: "#FAF8F2",
        ink: "#202820",
      },
      fontFamily: {
        sans: ["var(--font-noto-devanagari)", "Noto Sans Devanagari", "sans-serif"],
      },
      borderRadius: {
        botanical: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
