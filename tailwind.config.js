/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        pirateBlack: '#0a0a0f',
        cyanGlow: '#00fff7',
        purpleGlow: '#a259ff',
        goldAccent: '#ffd700',
        chestBrown: '#3e2723',
      },
      boxShadow: {
        glowCyan: '0 0 20px #00fff7',
        glowPurple: '0 0 20px #a259ff',
        chest: '0 4px 30px #3e2723',
      },
      fontFamily: {
        pirate: ['Pirata One', 'cursive'],
      },
      backgroundImage: {
        pirateMap: "url('/public/pirate-map-bg.svg')",
      },
    },
  },
  plugins: [],
};
