import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff7ff",
          100: "#d9ecff",
          500: "#2a7fff",
          600: "#1267e6",
          700: "#0f51b4"
        }
      }
    }
  },
  plugins: []
};

export default config;
