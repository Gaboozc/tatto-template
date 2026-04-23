/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void:   '#0a0a0a',   // negro absoluto — fondo base
        blood:  '#c0392b',   // rojo sangre — acento principal
        ash:    '#1a1a1a',   // negro ceniza — cards
        iron:   '#2a2a2a',   // gris oscuro — bordes
        silver: '#a0a0a0',   // gris plata — texto secundario
        smoke:  '#f0f0f0',   // blanco humo — texto principal
      },
      fontFamily: {
        display:  ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body:     ['"Barlow Condensed"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
