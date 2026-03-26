/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ─── COULEURS CAVE EAU DE VIE ─────────────────────────
      colors: {
        gold: {
          DEFAULT: '#C9A96E',
          light:   '#E8D5A3',
          dark:    '#A07840',
          50:      '#FBF6ED',
          100:     '#F4E9D0',
          200:     '#E8D5A3',
          300:     '#DCC07A',
          400:     '#C9A96E',   // ← gold principal
          500:     '#B8924A',
          600:     '#A07840',
          700:     '#7A5A2E',
          800:     '#523C1E',
          900:     '#2C1E0F',
        },
        cave: {
          DEFAULT: '#1A0A0A',
          50:      '#F8F4EE',   // ← fond crème
          100:     '#F0E8DC',
          200:     '#D4BFA4',
          300:     '#B8967A',
          400:     '#7A6355',   // ← muted/gris-brun
          500:     '#4A3028',
          600:     '#2C1810',   // ← texte principal
          700:     '#1E0E0E',
          800:     '#1A0A0A',   // ← deep / fond navbar
          900:     '#0D0505',   // ← fond footer bottom
        },
        wine: '#8B2020',        // ← accent rouge bordeaux
      },

      // ─── POLICES ──────────────────────────────────────────
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
      },

      // ─── ANIMATIONS ───────────────────────────────────────
      keyframes: {
        fadeDown: {
          '0%':   { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-down': 'fadeDown 0.15s ease',
        'fade-in':   'fadeIn 0.25s ease',
        'slide-up':  'slideUp 0.3s ease',
      },
    },
  },
  plugins: [],
}