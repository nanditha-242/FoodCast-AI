module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          700: '#1e40af'
        }
      }
    }
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light','dark'],
  },
};
