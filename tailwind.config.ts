import type { Config } from 'tailwindcss'

/**
 * Chief Studios — טוקנים
 *
 * הכל מגיע ממערכת העיצוב של Chief Studios (tokens.json). שום ערך לא הומצא.
 *
 *   brand.*    — צבעי הסימן ורגעי מותג. לא משתנים במצב כהה.
 *   surface.*  — רקעים: page (העמוד), card (כרטיסים), inverse (הפס הנייבי:
 *                ראש האתר, פוטר, הירו).
 *   ink.*      — טקסט על page ועל card. ink-muted רק על card: על page יוצא
 *                4.46:1, מתחת לסף.
 *   accent-text / teal-text — מבטא בטקסט. brand-turquoise אף פעם לא טקסט
 *                על לבן (1.8:1), ו-brand-fuchsia כטקסט רק מ-24px.
 *   on-inverse.* — טקסט על surface-inverse.
 *
 * צבעי הממשק הם משתני CSS (src/app/globals.css) ומתחלפים לבד במצב כהה.
 */

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#273E47',
          turquoise: '#00D9C0',
          fuchsia: '#E75480',
          white: '#FFFFFF',
        },
        surface: {
          page: 'var(--surface-page)',
          card: 'var(--surface-card)',
          inverse: 'var(--surface-inverse)',
        },
        line: 'var(--line)',
        ink: {
          DEFAULT: 'var(--ink)',
          muted: 'var(--ink-muted)',
        },
        'accent-text': 'var(--accent-text)',
        'teal-text': 'var(--teal-text)',
        // טקסט על מילוי accent-text (כפתור ראשי): לבן במצב בהיר, כהה במצב כהה
        'on-accent': 'var(--on-accent)',
        'on-inverse': {
          DEFAULT: '#FFFFFF',          // 11.3:1 על #273E47
          muted: '#93AEB8',            // 4.8:1 על #273E47 (ink-muted של מצב כהה)
          accent: '#FF9EB5',           // 5.8:1 על #273E47 (accent-text של מצב כהה)
          teal: '#00D9C0',             // 6.3:1 על #273E47
        },
        pattern: {
          strand: '#3B5762',
          turquoise: '#12938A',
          fuchsia: '#914A66',
        },
      },

      fontFamily: {
        // Rubik — כותרות, eyebrow; Heebo — טקסט רץ
        display: ['Rubik', 'Heebo', 'system-ui', 'sans-serif'],
        sans: ['Heebo', 'Rubik', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        // [גודל, { lineHeight, letterSpacing, fontWeight }] לפי tokens.json
        display: ['34px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
        'display-sm': ['25px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
        heading: ['26px', { lineHeight: '1.2', fontWeight: '600' }],
        'heading-sm': ['21px', { lineHeight: '1.2', fontWeight: '600' }],
        title: ['18px', { lineHeight: '1.3', fontWeight: '600' }],
        eyebrow: ['12px', { lineHeight: '1.4', letterSpacing: '0.14em', fontWeight: '600' }],
        lede: ['15.5px', { lineHeight: '1.65', fontWeight: '300' }],
        body: ['14px', { lineHeight: '1.65', fontWeight: '300' }],
        caption: ['12px', { lineHeight: '1.5', fontWeight: '400' }],
      },

      spacing: {
        'space-xs': '8px',
        'space-sm': '12px',
        'space-md': '16px',
        'space-lg': '24px',
        'space-xl': '36px',
      },

      borderRadius: {
        sm: '10px',   // radius-sm: אריחים קטנים, תגיות
        md: '14px',   // radius-md: כרטיסים
        lg: '16px',   // radius-lg: פאנלים ומכולות
        pill: '999px',
      },

      maxWidth: {
        content: '1200px',
      },

      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
}

export default config
