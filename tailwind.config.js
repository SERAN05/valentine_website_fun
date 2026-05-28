/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05070f',
          900: '#0a0f1f',
          800: '#0f1730',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,.06), 0 0 40px rgba(124,58,237,.25), 0 0 100px rgba(59,130,246,.18)',
        'glow-sm': '0 0 0 1px rgba(255,255,255,.06), 0 0 24px rgba(124,58,237,.22)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-14px,0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        floaty: 'floaty 8s ease-in-out infinite',
        shimmer: 'shimmer 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

