import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        // WhatsApp palette
        wa: {
          teal:       '#075e54',
          'teal-lt':  '#128c7e',
          green:      '#25d366',
          'green-lt': '#dcf8c6',
          bg:         '#e5ddd5',
          'panel-bg': '#f0f2f5',
          'chat-bg':  '#efeae2',
          icon:       '#54656f',
          'msg-out':  '#d9fdd3',
          'msg-in':   '#ffffff',
          tick:       '#53bdeb',
          separator:  '#e9edef',
          'text-primary':   '#111b21',
          'text-secondary': '#667781',
          'text-muted':     '#8696a0',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'typing-dot': {
          '0%, 60%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-6px)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'typing-dot': 'typing-dot 1.2s infinite ease-in-out',
        'fade-in': 'fade-in 0.2s ease-out',
      },
      backgroundImage: {
        'wa-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cdefs%3E%3Cpattern id='p' x='0' y='0' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Ccircle cx='40' cy='40' r='1.5' fill='%23ccc' opacity='.25'/%3E%3Ccircle cx='0' cy='0' r='1.5' fill='%23ccc' opacity='.25'/%3E%3Ccircle cx='80' cy='0' r='1.5' fill='%23ccc' opacity='.25'/%3E%3Ccircle cx='0' cy='80' r='1.5' fill='%23ccc' opacity='.25'/%3E%3Ccircle cx='80' cy='80' r='1.5' fill='%23ccc' opacity='.25'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='80' height='80' fill='url(%23p)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [animate],
}

export default config
