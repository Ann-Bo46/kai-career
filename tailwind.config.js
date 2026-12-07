/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: '1rem', screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1200px' } },
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        brand: { DEFAULT: '#0B5FFF', deep: '#0A2A66', sky: '#38BDF8', violet: '#3B82F6' },
        navy: '#071A3A',
        ice: '#E6F2FF',
        success: '#10B981',
        danger: '#EF4444',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { card: '1rem', control: '0.625rem' },
      boxShadow: {
        soft: '0 1px 2px rgb(var(--shadow) / .06), 0 8px 24px -8px rgb(var(--shadow) / .12)',
        lift: '0 2px 4px rgb(var(--shadow) / .06), 0 16px 40px -12px rgb(var(--shadow) / .22)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0B5FFF 0%, #0EA5E9 60%, #22D3EE 100%)',
        'brand-gradient-text': 'linear-gradient(90deg, #0B5FFF, #22D3EE)',
      },
    },
  },
  plugins: [],
};
