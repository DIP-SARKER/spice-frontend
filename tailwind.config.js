/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#211B15',
          soft: '#332A21',
          faint: '#4A3E32',
        },
        paper: {
          DEFAULT: '#FBF6EC',
          dim: '#F2EADA',
        },
        mango: {
          50: '#FDF4E2',
          100: '#FAE7BE',
          300: '#F0C577',
          500: '#E6A234',
          600: '#CC8A1F',
          700: '#A56C16',
        },
        chili: {
          400: '#D9694F',
          500: '#C1442D',
          600: '#A23421',
        },
        basil: {
          400: '#6C9873',
          500: '#4C7A55',
          600: '#396142',
        },
        slate: {
          50: '#F7F5F1',
          400: '#8A8072',
          500: '#6B6153',
          600: '#4E463B',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 24px -8px rgba(33, 27, 21, 0.18)',
        card: '0 2px 10px -2px rgba(33, 27, 21, 0.12)',
        lift: '0 16px 40px -12px rgba(33, 27, 21, 0.28)',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop': {
          '0%': { transform: 'scale(0.96)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(198, 68, 45, 0.35)' },
          '100%': { boxShadow: '0 0 0 10px rgba(198, 68, 45, 0)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.35s ease-out',
        'pop': 'pop 0.25s ease-out',
        'pulse-ring': 'pulse-ring 1.6s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
