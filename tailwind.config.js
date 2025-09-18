/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 15% 95%)',
        accent: 'hsl(180 75% 50%)',
        primary: 'hsl(240 75% 50%)',
        surface: 'hsl(0 0% 100%)',
        border: 'hsl(220 15% 85%)',
        text: {
          primary: 'hsl(220 15% 15%)',
          secondary: 'hsl(220 15% 45%)',
        },
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 15%, 50%, 0.1)',
      },
      animation: {
        'fill-progress': 'fillProgress 1s ease-out forwards',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fillProgress: {
          '0%': { height: '0%' },
          '100%': { height: 'var(--fill-percentage)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

