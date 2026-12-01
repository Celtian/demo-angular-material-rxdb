/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

module.exports = {
  content: ['./src/**/*.{html,ts,css}'],
  theme: {
    colors: {
      blue: colors.blue,
      cyan: colors.cyan,
      gray: colors.gray,
      green: colors.green,
      lime: colors.lime,
      orange: colors.orange,
      red: colors.red,
      violet: colors.violet,
      white: colors.white,
      yellow: colors.yellow,
      light: 'var(--color-light)',
      'light-active': 'var(--color-light-active)',
      'light-disabled': 'var(--color-light-disabled)',
      dark: 'var(--color-dark)',
      'dark-active': 'var(--color-dark-active)',
      'dark-disabled': 'var(--color-dark-disabled)',
    },
    extend: {},
  },
  plugins: [],
};
