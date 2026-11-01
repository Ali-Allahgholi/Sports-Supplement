/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'system-ui', 'sans-serif'],
        jost: ['Vazirmatn', 'Jost', 'system-ui', 'sans-serif'],
        sans: ['Vazirmatn', 'Plus Jakarta Sans', 'Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        asn: {
          dark: '#1C252E',
          orange: '#F25A2B',
          cream: '#F6EBD3',
          muted: '#8C949C',
          band: '#2B343D',
        }
      }
    },
  },
  plugins: [],
}
