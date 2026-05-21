/**
 * Tailwind config — uses CSS variables defined in index.html so all
 * theme-aware colors react to `[data-theme]` switching automatically.
 *
 * Brand tokens (accent/green/red/gold) are fixed. Surface/text tokens
 * resolve from variables so dark/light themes work transparently.
 */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Theme-aware surfaces / text (resolve via CSS variables).
        primary: 'var(--bg)',
        secondary: 'var(--bg2)',
        elevated: 'var(--bg3)',
        surface: 'var(--bg2)',
        input: 'var(--input)',
        divider: 'var(--div)',
        text: 'var(--text)',
        hint: 'var(--hint)',
        'toggle-off': 'var(--toggle-off)',

        // Soft accent tints (used for selected pills, status chips, etc).
        'tint-blue': 'var(--tint-blue)',
        'tint-green': 'var(--tint-green)',
        'tint-gold': 'var(--tint-gold)',
        'tint-red': 'var(--tint-red)',
        'tint-purple': 'var(--tint-purple)',
        'tint-success': 'var(--tint-success)',

        // Brand colors — kept stable across themes.
        accent: 'var(--accent)',
        gold: 'var(--gold)',
        'button-fill': 'var(--green)',
        'button-withdraw': 'var(--red)',
        success: 'var(--green)',
        warning: 'var(--gold)',
        error: 'var(--red)',
        'error-muted': 'var(--tint-red)',
        'warning-muted': 'var(--tint-gold)',
        usdt: 'var(--usdt)',
      },
      backgroundImage: {
        // Telegram-style soft surface gradient used by elevated panels.
        secondary:
          'linear-gradient(180deg, var(--bg2) 0%, var(--bg2) 0.01%, var(--bg3) 240%)',
      },
      boxShadow: {
        lg: '0px 1px 2px var(--shadow), 0px 1px 3px 1px var(--shadow)',
        card: '0 4px 16px var(--shadow)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Inter',
          'Segoe UI',
          'SF Pro Display',
          'system-ui',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: ['Russo One', 'Bebas Neue', 'system-ui', 'sans-serif'],
        numeric: ['Bebas Neue', 'Russo One', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
