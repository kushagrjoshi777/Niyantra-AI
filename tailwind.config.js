/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          elevated: 'var(--bg-elevated)',
        },
        border: {
          primary: 'var(--border-primary)',
          strong: 'var(--border-strong)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          gold: 'var(--gold)',
          goldLight: 'var(--gold-light)',
        },
        status: {
          critical: 'var(--status-critical)',
          elevated: 'var(--status-elevated)',
          healthy: 'var(--status-healthy)',
          neutral: 'var(--status-neutral)',
        }
      },
      boxShadow: {
        none: 'none',
      }
    },
  },
  // We can't entirely disable border radius because we might need some circles (like status dots), but we shouldn't use rounded-* on panels
  plugins: [],
}
