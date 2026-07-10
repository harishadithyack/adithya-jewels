/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory:      '#FAF7F2',
        'ivory-dark': '#F0EBE1',
        gold:       '#C9A959',
        'gold-dark':'#B8860B',
        'gold-light':'#E8D5A3',
        jet:        '#1A1A1A',
        'jet-light':'#2D2D2D',
        charcoal:   '#4A4A4A',
        muted:      '#8A8A8A',
        emerald:    '#1B4332',
        burgundy:   '#6B2737',
        whatsapp:   '#25D366',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['Montserrat', 'Lato', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': '0.625rem',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      letterSpacing: {
        widest:      '0.25em',
        'extra-wide':'0.35em',
      },
      animation: {
        shimmer:   'shimmer 1.5s infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up':'slideUp 0.5s ease-out',
        pulse2:    'pulse2 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulse2:  { '0%,100%': { transform: 'scale(1)', opacity: 1 }, '50%': { transform: 'scale(1.12)', opacity: 0.85 } },
      },
      boxShadow: {
        luxury:      '0 4px 24px rgba(201,169,89,0.15)',
        'luxury-lg': '0 8px 48px rgba(201,169,89,0.2)',
        card:        '0 2px 16px rgba(26,26,26,0.08)',
        'card-hover':'0 8px 32px rgba(26,26,26,0.12)',
      },
    },
  },
  plugins: [],
};
