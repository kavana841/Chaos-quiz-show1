/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bangers', 'Baloo Tamma 2', 'cursive'],
        body: ['"Baloo Tamma 2"', 'sans-serif'],
      },
      keyframes: {
        flash: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.15', transform: 'scale(0.7)' },
        },
        'float-up': {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-110vh) rotate(360deg)', opacity: '0' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0) rotate(-12deg)', opacity: '0' },
          '70%': { transform: 'scale(1.15) rotate(3deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        'score-pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.6) rotate(-4deg)' },
          '100%': { transform: 'scale(1)' },
        },
        wobble: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'bg-pan': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        swing: {
          '0%, 100%': { transform: 'rotate(10deg)' },
          '50%': { transform: 'rotate(22deg)' },
        },
        'swing-rev': {
          '0%, 100%': { transform: 'rotate(-10deg)' },
          '50%': { transform: 'rotate(-22deg)' },
        },
        'blink-host': {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '96%': { transform: 'scaleY(0.1)' },
        },
        'shake-screen': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '10%': { transform: 'translate(-10px, 5px) rotate(-1.2deg)' },
          '25%': { transform: 'translate(9px, -6px) rotate(1deg)' },
          '40%': { transform: 'translate(-8px, -4px) rotate(-0.8deg)' },
          '55%': { transform: 'translate(10px, 6px) rotate(1.2deg)' },
          '70%': { transform: 'translate(-6px, 3px) rotate(-0.6deg)' },
          '85%': { transform: 'translate(5px, -3px) rotate(0.5deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(100vw)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        flash: 'flash 1.1s ease-in-out infinite',
        'float-up': 'float-up 3.2s linear forwards',
        'pop-in': 'pop-in 0.35s ease-out both',
        'score-pop': 'score-pop 0.5s ease-out',
        wobble: 'wobble 0.9s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
        'bg-pan': 'bg-pan 14s ease infinite',
        swing: 'swing 5s ease-in-out infinite',
        'swing-rev': 'swing-rev 6s ease-in-out infinite',
        'blink-host': 'blink-host 3.4s linear infinite',
        'shake-screen': 'shake-screen 0.7s ease-in-out 2',
        marquee: 'marquee 18s linear infinite',
      },
    },
  },
  plugins: [],
};
