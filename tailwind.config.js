/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        iconBg: "var(--iconBg)",
        tertiary: "var(--tertiary)",
        background: "var(--background-color)",
        text: "var(--text-color)",
      },
      fontFamily: {
        regular: ["regular"],
        medium: ["medium"],
        semiBold: ["semiBold"],
        bold: ["bold"],
        extraBold: ["extraBold"],
        black: ["black"],
      }
    },
  },
  plugins: [],
}

