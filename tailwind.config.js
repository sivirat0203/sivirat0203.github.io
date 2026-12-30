/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      "royal-red": "#C8102E",
      crimson: "#D71920",
      "rich-black": "#0B0B0D",
      charcoal: "#171719",
      "deep-navy": "#14213D",
      "electric-blue": "#1D4ED8",
      "pure-white": "#FFFFFF",
      "soft-grey": "#A1A1AA",
    },
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "crimson-glow": "0 0 28px rgba(200, 16, 46, 0.32)",
        "crimson-intense": "0 0 42px rgba(215, 25, 32, 0.42)",
        "blue-glow": "0 0 24px rgba(29, 78, 216, 0.28)",
      },
      backgroundImage: {
        "crimson-gradient": "linear-gradient(135deg, #C8102E 0%, #D71920 100%)",
        "surface-gradient": "linear-gradient(160deg, #171719 0%, #0B0B0D 100%)",
        "navy-gradient": "linear-gradient(145deg, #14213D 0%, #0B0B0D 100%)",
      },
    },
  },
  plugins: [],
};
