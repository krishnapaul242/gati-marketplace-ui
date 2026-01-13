/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('../shared/ui/tailwind.config.cjs')],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    '../shared/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
};
