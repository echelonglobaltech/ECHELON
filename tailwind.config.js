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
        alabaster: '#F8F8F6',
        charcoal: '#0C0D10',
        obsidian: '#14161B',
        ink: {
          DEFAULT: '#111216',
          muted: '#5C606B',
        },
        cobalt: {
          DEFAULT: '#2D4EFF',
          hover: '#1E3CE0',
          soft: 'rgba(45, 78, 255, 0.08)',
        },
        mineral: '#E6E8EC',
        live: '#10B981',
      },
      borderRadius: {
        card: '22px',
        stage: '26px',
      },
      boxShadow: {
        soft: '0 20px 50px rgba(17, 18, 22, 0.06)',
        lift: '0 24px 64px rgba(17, 18, 22, 0.1)',
        dark: '0 28px 80px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
