/** @type {import('tailwindcss').Config} */

// AKQA Design System — Tailwind Configuration
// Derived directly from /tokens/**/*.json
// To update: edit the token JSON files, then regenerate this config.

const { fontFamily } = require('tailwindcss/defaultTheme')

module.exports = {
  content: [
    './src/**/*.{html,js,ts,jsx,tsx,vue,svelte}',
    './components/**/*.{html,js,ts,jsx,tsx}',
    './pages/**/*.{html,js,ts,jsx,tsx}',
  ],

  theme: {
    // ─── Container ────────────────────────────────────────────────────────────
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        md: '2.5rem',
        lg: '5rem',
      },
    },

    // ─── Screens (breakpoints) ────────────────────────────────────────────────
    screens: {
      sm:  '640px',
      md:  '768px',
      lg:  '1024px',
      xl:  '1280px',
      '2xl': '1440px',
      '3xl': '1920px',
    },

    extend: {
      // ─── Colors ─────────────────────────────────────────────────────────────
      colors: {
        black: {
          DEFAULT: '#000000',
          900: '#0A0A0A',
          800: '#1A1A1A',
          700: '#2A2A2A',
          600: '#3D3D3D',
        },
        white: {
          DEFAULT: '#FFFFFF',
          100: '#FAFAFA',
          200: '#F5F5F5',
        },
        gray: {
          100: '#EDEDED',
          200: '#D9D9D9',
          300: '#BFBFBF',
          400: '#9E9E9E',
          500: '#757575',
          600: '#616161',
          700: '#424242',
          800: '#212121',
        },
        accent: {
          red:   '#E8000D',
          amber: '#F5A623',
          green: '#00C853',
          blue:  '#0066FF',
        },
        // Semantic aliases — use these in components
        background: {
          primary:   '#FFFFFF',
          secondary: '#FAFAFA',
          inverse:   '#000000',
          elevated:  '#F5F5F5',
        },
      },

      // ─── Typography ──────────────────────────────────────────────────────────
      fontFamily: {
        display: ["'Neue Haas Grotesk Display'", "'Helvetica Neue'", 'Helvetica', 'Arial', ...fontFamily.sans],
        text:    ["'Neue Haas Grotesk Text'",    "'Helvetica Neue'", 'Helvetica', 'Arial', ...fontFamily.sans],
        mono:    ["'JetBrains Mono'", "'Fira Code'", "'Courier New'", ...fontFamily.mono],
      },

      fontSize: {
        '10':  ['10px',  { lineHeight: '1.4' }],
        '11':  ['11px',  { lineHeight: '1.4' }],
        '12':  ['12px',  { lineHeight: '1.4' }],
        '13':  ['13px',  { lineHeight: '1.4' }],
        '14':  ['14px',  { lineHeight: '1.6' }],
        '16':  ['16px',  { lineHeight: '1.6' }],
        '18':  ['18px',  { lineHeight: '1.6' }],
        '20':  ['20px',  { lineHeight: '1.6' }],
        '24':  ['24px',  { lineHeight: '1.2' }],
        '28':  ['28px',  { lineHeight: '1.2' }],
        '32':  ['32px',  { lineHeight: '1.2' }],
        '40':  ['40px',  { lineHeight: '1.1' }],
        '48':  ['48px',  { lineHeight: '1.1' }],
        '56':  ['56px',  { lineHeight: '1.1' }],
        '64':  ['64px',  { lineHeight: '1.1' }],
        '80':  ['80px',  { lineHeight: '1.05'}],
        '96':  ['96px',  { lineHeight: '1.0' }],
        '120': ['120px', { lineHeight: '1.0' }],
        '160': ['160px', { lineHeight: '1.0' }],
      },

      fontWeight: {
        light:    '300',
        regular:  '400',
        medium:   '500',
        semibold: '600',
        bold:     '700',
        black:    '900',
      },

      letterSpacing: {
        tighter: '-0.04em',
        tight:   '-0.02em',
        normal:  '0em',
        wide:    '0.04em',
        wider:   '0.08em',
        widest:  '0.16em',
        caps:    '0.12em',
      },

      lineHeight: {
        none:    '1',
        tight:   '1.1',
        snug:    '1.2',
        normal:  '1.4',
        relaxed: '1.6',
        loose:   '1.8',
      },

      // ─── Spacing ─────────────────────────────────────────────────────────────
      spacing: {
        '0':   '0px',
        'px':  '1px',
        '0.5': '2px',
        '1':   '4px',
        '1.5': '6px',
        '2':   '8px',
        '2.5': '10px',
        '3':   '12px',
        '4':   '16px',
        '5':   '20px',
        '6':   '24px',
        '7':   '28px',
        '8':   '32px',
        '10':  '40px',
        '12':  '48px',
        '14':  '56px',
        '16':  '64px',
        '20':  '80px',
        '24':  '96px',
        '28':  '112px',
        '32':  '128px',
        '40':  '160px',
        '48':  '192px',
        '56':  '224px',
        '64':  '256px',
      },

      // ─── Border Radius ───────────────────────────────────────────────────────
      borderRadius: {
        none:    '0px',
        sm:      '2px',
        DEFAULT: '4px',
        md:      '6px',
        lg:      '8px',
        xl:      '12px',
        '2xl':   '16px',
        full:    '9999px',
      },

      // ─── Shadows ─────────────────────────────────────────────────────────────
      boxShadow: {
        none:    'none',
        sm:      '0 1px 2px 0 rgba(0,0,0,0.08)',
        DEFAULT: '0 2px 8px 0 rgba(0,0,0,0.10)',
        md:      '0 4px 16px 0 rgba(0,0,0,0.12)',
        lg:      '0 8px 32px 0 rgba(0,0,0,0.14)',
        xl:      '0 16px 48px 0 rgba(0,0,0,0.18)',
        '2xl':   '0 24px 64px 0 rgba(0,0,0,0.22)',
        inner:   'inset 0 2px 4px 0 rgba(0,0,0,0.08)',
      },

      // ─── Transitions ─────────────────────────────────────────────────────────
      transitionDuration: {
        instant: '0ms',
        fast:    '100ms',
        normal:  '200ms',
        slow:    '300ms',
        slower:  '500ms',
        slowest: '800ms',
      },

      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
        in:      'cubic-bezier(0.4, 0, 1, 1)',
        out:     'cubic-bezier(0, 0, 0.2, 1)',
        linear:  'linear',
        sharp:   'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },

      // ─── Z-Index ─────────────────────────────────────────────────────────────
      zIndex: {
        base:     '0',
        raised:   '10',
        dropdown: '100',
        sticky:   '200',
        overlay:  '300',
        modal:    '400',
        toast:    '500',
        tooltip:  '600',
      },

      // ─── Min/Max Sizes ───────────────────────────────────────────────────────
      maxWidth: {
        prose:   '65ch',
        content: '640px',
        site:    '1440px',
        full:    '1920px',
      },

      // ─── Aspect Ratios ───────────────────────────────────────────────────────
      aspectRatio: {
        'work':     '16 / 9',
        'portrait': '3 / 4',
        'square':   '1 / 1',
      },
    },
  },

  plugins: [
    // Uncomment as needed:
    // require('@tailwindcss/typography'),
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/aspect-ratio'),
  ],
}
