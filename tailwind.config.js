/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace']
      },
      colors: {
        ink: '#080b10',
        panel: '#101721',
        line: '#223044',
        muted: '#8ea0b8',
        accent: '#38bdf8'
      },
      boxShadow: {
        soft: '0 18px 80px rgba(0, 0, 0, 0.28)'
      }
    }
  },
  plugins: []
}
