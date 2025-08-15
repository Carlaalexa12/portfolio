
import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slatebrand: "#364455",
        tealbrand: "#568495",
      },
      fontFamily: {
        body: ['Alata', 'system-ui', 'sans-serif'],
        display: ['"ITC Motter Corpus"', 'Alata', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        cmgrid: "radial-gradient(currentColor 1px, transparent 1px)",
      },
      backgroundSize: {
        cmgrid: "16px 16px",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        '2xl': '1rem',
      },
      transitionTimingFunction: {
        'quick': 'cubic-bezier(0.2, 0.8, 0.2, 1)'
      }
    },
  },
  plugins: [],
}
export default config
