import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F6F0",
        surface: "#FFFEFA",
        "surface-raised": "#EFF0E8",
        foreground: "#252B25",
        muted: "#6D746B",
        accent: "#496D50",
        border: "#DDDFD5",
      },
    },
  },
  plugins: [],
};

export default config;
