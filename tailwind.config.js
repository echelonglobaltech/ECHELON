/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        alabaster: '#F8F8F6',
        charcoal: '#090A0D',
        obsidian: '#12141A',
        cobalt: '#2D4EFF',
        live: '#10B981',
      },
      boxShadow: {
        soft: '0 20px 50px rgba(17, 18, 22, 0.06)',
        lift: '0 24px 64px rgba(17, 18, 22, 0.1)',
        dark: '0 28px 80px rgba(0, 0, 0, 0.48)',
      },
    },
  },
  plugins: [],
};
