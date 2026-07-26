/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rust: {
          50: '#fdf4f0',
          100: '#fbe6dc',
          200: '#f7cfbf',
          300: '#f0ac96',
          400: '#e57b5f',
          500: '#c84b26',
          600: '#b33d1c',
          700: '#993317',
          800: '#7d2b17',
          900: '#672717',
        },
        cream: {
          50: '#fdfbf7',
          100: '#faf8f5',
          200: '#f5efe6',
          300: '#ebe2d5',
          400: '#d9cbba',
        },
        saffron: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        emerald: {
          500: '#10b981',
          600: '#059669',
        }
      }
    },
  },
  plugins: [],
}
