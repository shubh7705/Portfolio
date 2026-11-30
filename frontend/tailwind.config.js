/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    borderRadius: {
      none: '0px',
      sm: '0px',
      DEFAULT: '0px',
      md: '0px',
      lg: '0px',
      xl: '0px',
      '2xl': '0px',
      full: '0px',
    },
    extend: {
      colors: {
        'bg-dark': 'var(--bg-dark)',
        'bg-cream': 'var(--bg-cream)',
        'surface-card': 'var(--card)',
        ink: 'var(--ink)',
        accent: 'var(--accent)',
        'text-hero': 'var(--text-hero)',
        'text-muted': 'var(--text-muted)',
        'tag-bg': 'var(--tag-bg)',
        'ok-bg': 'var(--ok-bg)',
        'ok-text': 'var(--ok-text)',
        'idle-bg': 'var(--idle-bg)',
      },
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
