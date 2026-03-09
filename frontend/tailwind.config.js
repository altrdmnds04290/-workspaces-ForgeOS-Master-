/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forge-bg': '#0a0a0a',
        'forge-panel': '#111111',
        'forge-border': '#2a2a2a',
        'phoenix-ember': '#ff4800',
        'phoenix-glow': '#ff7d47',
        'text-primary': '#d4d4d4',
        'text-secondary': '#737373',
      }
    },
  },
  plugins: [],
}
