/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography";
export default {
  content: ["./src/**/*.{njk,md,html}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0A0D3F", 800: "#11164f", 700: "#16386b" },
        sky: { brand: "#2FD3FF" },
        lilac: { brand: "#C572FF" },
        mist: "#F3F4FA"
      },
      fontFamily: { sans: ["Montserrat", "ui-sans-serif", "system-ui", "sans-serif"] },
      maxWidth: { site: "1240px" }
    }
  },
  plugins: [typography]
};
