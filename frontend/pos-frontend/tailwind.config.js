/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enable dark mode manually using "dark" class
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pos: {
          bg: '#0f172a',          // Deep slate background (main)
          panel: '#1e293b',       // Secondary panels
          accent: '#22c55e',      // Vivid green accents
          accentDark: '#16a34a',  // Slightly darker green (hover)
          text: '#e2e8f0',        // Light gray text
          subtext: '#94a3b8',     // Muted gray
          border: '#334155',      // Soft slate borders
          danger: '#ef4444',      // Red for void/delete
        },
      },
      boxShadow: {
        soft: '0 2px 6px rgba(0, 0, 0, 0.3)',
        glow: '0 0 10px rgba(34, 197, 94, 0.3)',
      },
    },
  },
  plugins: [],
};
