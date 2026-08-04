/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0F',
        surface: {
          DEFAULT: '#14141C',
          elevated: '#1C1C28',
          highlight: '#282838',
        },
        border: '#2A2A3A',
        primary: {
          DEFAULT: '#E8102C',
          dark: '#B00C22',
          glow: 'rgba(232, 16, 44, 0.3)',
        },
        traffic: {
          green: '#00E868',
          'green-dark': '#00B850',
          yellow: '#E8C800',
          'yellow-dark': '#B89800',
          red: '#E83030',
          'red-dark': '#B82020',
        },
        text: {
          primary: '#F0F0F5',
          secondary: '#A0A0B8',
          muted: '#606078',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Orbitron', 'monospace'],
      },
      boxShadow: {
        'glow-red': '0 0 24px rgba(232, 16, 44, 0.3)',
        'glow-green': '0 0 16px rgba(0, 232, 104, 0.4)',
        'glow-yellow': '0 0 16px rgba(232, 200, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
