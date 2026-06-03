/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        forest: '#24350D',
        moss:   '#A9B52D',
        lime:   '#C9D74A',
        ivory:  '#F2EEE8',
      },
      fontFamily: {
        display: ['"Baloo 2 Variable"', 'ui-sans-serif', 'system-ui'],
        sans:    ['"Inter Variable"', 'ui-sans-serif', 'system-ui'],
      },
      fontSize: {
        '7xl': ['4.5rem',   { lineHeight: '1.05' }],
        '8xl': ['6rem',     { lineHeight: '1'    }],
        '9xl': ['8rem',     { lineHeight: '0.95' }],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight:   '-0.02em',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
};
