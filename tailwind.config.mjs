/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: "#f4f4f0",
        muted: "#a4a7a0",
        app: "#090a09",
        panel: "#121412",
        raised: "#1b1e1a",
        line: "#30352f",
        lime: "#98F300",
        blue: "#2400F9",
        copper: "#d1844c",
        steel: "#8f9892"
      },
      fontFamily: {
        archivo: ["Archivo", "ui-sans-serif", "system-ui", "sans-serif"],
        barlow: ["Barlow Semi Condensed", "ui-sans-serif", "system-ui", "sans-serif"],
        caveat: ["Caveat", "cursive"],
        dm: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        literata: ["Literata", "ui-serif", "Georgia", "serif"],
        mono: ["JetBrains Mono", "Cascadia Code", "ui-monospace", "monospace"],
        robotoCondensed: ["Roboto Condensed", "ui-sans-serif", "system-ui", "sans-serif"],
        robotoSlab: ["Roboto Slab", "ui-serif", "Georgia", "serif"],
        sourceSans: ["Source Sans 3", "ui-sans-serif", "system-ui", "sans-serif"],
        sourceSerif: ["Source Serif 4", "ui-serif", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(152 243 0 / 0.16), 0 24px 80px rgb(0 0 0 / 0.48)"
      }
    }
  },
  plugins: []
};
