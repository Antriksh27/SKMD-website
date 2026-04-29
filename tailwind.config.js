/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      colors: {
        background: '#FAF8F5',
        foreground: '#1A1A1A',
        sage: '#8A9E8C',
        darkgreen: '#1B2E20',
        accent: '#C9A44A', // Antique Gold
        charcoal: '#1A1A1A',
        offwhite: '#FAF8F5',
      },
    },
  },
  plugins: [],
};
