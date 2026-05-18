/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'dark-green':   '#2C653B',
        'medium-green': '#568462',
        'light-green':  '#80A389',
        'very-light':   '#C0D1C4',
        'off-white':    '#EAF0EB',
        'dark-bg':      '#1A3D24',
        'darkest':      '#0F2318',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body:    ['Inter', 'sans-serif'],
        accent:  ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0F2318 0%, #1A3D24 40%, #2C653B 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(44,101,59,0.08) 0%, rgba(86,132,98,0.04) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out infinite 2s',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(44,101,59,0.12)',
        'card-hover': '0 12px 40px rgba(44,101,59,0.25)',
        'glow': '0 0 40px rgba(44,101,59,0.4)',
      },
    },
  },
  plugins: [],
}
