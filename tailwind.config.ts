import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: "#c8e6a0",
        "green-mid": "#a8d46e",
        "green-deep": "#7ab84a",
        orange: "#f5c87a",
        "orange-deep": "#e8a03a",
        purple: "#c4a8e0",
        "purple-deep": "#9070c0",
        smoke: "#f0ede8",
        cream: "#faf8f4",
        dark: "#2c2438",
      },
      fontFamily: {
        display: ["Nunito", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
