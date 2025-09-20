/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 40% 96.1%)',
        muted: 'hsl(220 46.9% 44.9%)',
        accent: 'hsl(262.1 83.3% 54.9%)',
        border: 'hsl(220 13% 88%)',
        primary: 'hsl(220 89.9% 51.2%)',
        surface: 'hsl(0 0% 100%)',
        destructive: 'hsl(0 65.9% 52.9%)',
        dark: {
          bg: 'hsl(224 71.4% 4.1%)',
          surface: 'hsl(220 14.3% 9.8%)',
          border: 'hsl(220 13% 18%)',
          muted: 'hsl(220 8.9% 46.1%)',
        }
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 13%, 20%, 0.1)',
        'modal': '0 12px 28px hsla(220, 13%, 20%, 0.16)',
      }
    },
  },
  plugins: [],
}