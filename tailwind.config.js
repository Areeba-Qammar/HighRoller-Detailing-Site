const site = require('./config/site');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './config/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        night: site.colors.base,
        surface: site.colors.surface,
        edge: site.colors.edge,
        gold: site.colors.accent,
        goldsoft: site.colors.accentSoft,
        cream: site.colors.text,
        muted: site.colors.muted,
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
