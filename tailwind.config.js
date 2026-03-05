/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        brand: {
          bg:      '#050d1f',
          card:    '#0d1e3d',
          mid:     '#0a1628',
          accent:  '#00e5c8',
          accent2: '#38bdf8',
          orange:  '#ff6b35',
          gold:    '#f59e0b',
        },
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #00e5c8, #38bdf8)',
        'gradient-dark':  'linear-gradient(160deg, #0a1628 0%, #050d1f 100%)',
      },
      animation: {
        'slide-up':      'slide-up 0.65s cubic-bezier(0.23,1,0.32,1) both',
        'scale-in':      'scale-in 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
        'marquee':       'marquee 28s linear infinite',
        'ken-burns':     'ken-burns 9s ease-out both',
        'spin-slow':     'spin-slow 22s linear infinite',
        'spin-reverse':  'spin-slow 18s linear infinite reverse',
      },
      keyframes: {
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.5)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'ken-burns': {
          from: { transform: 'scale(1) translateX(0)' },
          to:   { transform: 'scale(1.08) translateX(-1.5%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}