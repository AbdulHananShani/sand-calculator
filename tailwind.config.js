// tailwind.config.js
// Warm light theme: cream/sand surfaces, deep teal primary, amber accent.
// Legacy class names (dark-*, gray-*, text-white) are remapped to light-theme
// values so every existing component flips consistently.
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        white: '#201A15',
        primary: {
          50: '#EFF8F5', 100: '#D9EDE8', 200: '#B7DCD2', 300: '#115E59',
          400: '#0F766E', 500: '#0D9488', 600: '#0F766E', 700: '#115E59',
          800: '#134E4A', 900: '#123B38',
        },
        accent: { 300: '#92400E', 400: '#B45309', 500: '#D97706', 600: '#B45309' },
        dark: { 700: '#E7DCC8', 800: '#FFFFFF', 900: '#F5EDDD', 950: '#FAF6EF' },
        gray: {
          100: '#1C1917', 200: '#292524', 300: '#44403C', 400: '#57534E',
          500: '#6B6259', 600: '#A89C8C', 700: '#D8CCB4', 800: '#E7DCC8', 900: '#F5EDDD',
        },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
