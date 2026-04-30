export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hacker: {
          green: '#00FF41',
          dark: '#0D0208',
          black: '#000000',
        }
      },
      fontFamily: {
        mono: ['"Courier New"', 'Courier', 'monospace', 'ui-monospace', 'SFMono-Regular'],
      }
    },
  },
  plugins: [],
}
