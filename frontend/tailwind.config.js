/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0f',
          800: '#111118',
          700: '#1a1a27',
          600: '#22223a',
          500: '#2d2d4e',
        },
        accent: {
          purple: '#7c3aed',
          'purple-light': '#a855f7',
          blue: '#3b82f6',
          'blue-light': '#60a5fa',
          green: '#10b981',
          red: '#ef4444',
          orange: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
