/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#FBF9FD',
          DEFAULT: '#F3EFF7',
          subtle: '#F6F3FA',
          warm: '#ECE6F2',
          dark: '#E1D9EB',
        },
        sky: {
          light: '#EBF5FA',
          DEFAULT: '#CFE7F2',
          medium: '#99C9DF',
          dark: '#437A96',
          deep: '#244A5E',
        },
        lilac: {
          light: '#F3E4F0',
          DEFAULT: '#DFB8D6',
          medium: '#C78FB9',
          dark: '#7A4E75',
          deep: '#4B2E4A',
        },
        blush: {
          paper: '#F6ECF4',
          light: '#FAF3F8',
          DEFAULT: '#EAD4E5',
          medium: '#CFA3C4',
          dark: '#7D4F72',
        },
        plum: {
          light: '#947AAF',
          DEFAULT: '#6E518A',
          dark: '#553C6E',
          deep: '#332245',
          ink: '#21152E',
        },
        tape: {
          DEFAULT: 'rgba(247, 241, 250, 0.88)',
          lilac: 'rgba(223, 184, 214, 0.78)',
          sky: 'rgba(207, 231, 242, 0.82)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', '"Tajawal"', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'var(--font-sans)', '"Alexandria"', 'system-ui', 'sans-serif'],
        hand: ['var(--font-hand)', '"Aref Ruqaa"', 'serif'],
      },
      boxShadow: {
        xs: '0 1px 2px rgba(51, 34, 69, 0.06)',
        'paper-sm': '0 2px 5px -1px rgba(51, 34, 69, 0.08), 0 1px 3px -1px rgba(51, 34, 69, 0.05)',
        paper: '0 8px 20px -3px rgba(51, 34, 69, 0.10), 0 3px 6px -2px rgba(51, 34, 69, 0.06)',
        'paper-lg': '0 16px 30px -4px rgba(51, 34, 69, 0.12), 0 6px 12px -3px rgba(51, 34, 69, 0.08)',
        'paper-pinned': '0 18px 36px -6px rgba(51, 34, 69, 0.16), 0 8px 16px -4px rgba(51, 34, 69, 0.08)',
        tape: '0 1px 3px rgba(51, 34, 69, 0.15)',
      },
      borderRadius: {
        xs: '2px',
        torn: '2px 3px 2px 4px',
        card: '6px',
      },
    },
  },
  plugins: [],
};
