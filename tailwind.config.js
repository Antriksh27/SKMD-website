/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        ovo: ['var(--font-ovo)', 'serif'],
      },
        colors: {
          background: '#FFFFFF', // Pure White
          foreground: '#313130', // Dark Charcoal
          sage: '#8FA985', // Signature Sage
          accent: '#8FA985', // Using Sage as accent
          charcoal: '#313130',
          offwhite: '#FDF9F6', // Soft Cream
          pearl: '#F2F2EF', // Contrasted White
          primary: {
            DEFAULT: '#313130',
            foreground: '#FDF9F6',
          },
          muted: {
            DEFAULT: '#F2F2EF',
            foreground: '#313130DD', // Darker muted text (85% opacity equivalent)
          },
        },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'noise': 'noise 0.5s infinite',
      },
      keyframes: {
        noise: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-1%, -1%)' },
          '20%': { transform: 'translate(1%, 1%)' },
          '30%': { transform: 'translate(-2%, 2%)' },
          '40%': { transform: 'translate(2%, -2%)' },
          '50%': { transform: 'translate(-1%, 1%)' },
          '60%': { transform: 'translate(1%, -1%)' },
          '70%': { transform: 'translate(2%, 2%)' },
          '80%': { transform: 'translate(-2%, -2%)' },
          '90%': { transform: 'translate(1%, 1%)' },
        },
      },
    },
  },
  plugins: [],
};
