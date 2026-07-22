/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          950: '#0B0705',
          900: '#120C0A',
          850: '#18110D',
          800: '#231713',
          700: '#3A271F',
          600: '#54392D',
          500: '#755141',
          400: '#9E7461',
          300: '#C79F8C',
          200: '#E6D0C5',
          100: '#F5EBE6',
          50: '#FAF5F2',
        },
        gold: {
          500: '#D4AF37',
          400: '#E6C687',
          300: '#F3E5AB',
        },
        cream: '#FAF7F2',
        warmBeige: '#F4EBE1',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      animation: {
        'steam-flow': 'steamFlow 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        steamFlow: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: 0.2 },
          '50%': { transform: 'translateY(-20px) scale(1.15)', opacity: 0.7 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(3deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.8 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
