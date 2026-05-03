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
          background: '#FFFFFF', // Pure White
          foreground: '#313130', // Dark Charcoal
          sage: '#8FA985', // Signature Sage
          accent: '#8FA985', // Using Sage as accent
          charcoal: '#313130',
          offwhite: '#FDF9F6', // Soft Cream
          primary: {
            DEFAULT: '#313130',
            foreground: '#FDF9F6',
          },
          muted: {
            DEFAULT: '#FDF9F6',
            foreground: '#31313099', 
          },
        },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
