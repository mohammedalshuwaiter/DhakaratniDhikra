/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#F8F7F4',
          DEFAULT: '#EDECE8',
          subtle: '#F0EFEB',
          warm: '#E8E5DF',
          dark: '#E0DDD6',
        },
        sage: {
          light: '#E6E8E2',
          DEFAULT: '#D0D3C8',
          medium: '#A8AF9F',
          dark: '#5B6852',
          deep: '#3E4937',
        },
        taupe: {
          light: '#DFD7CE',
          DEFAULT: '#BEAB98',
          medium: '#9B8570',
          dark: '#715E4C',
          deep: '#4E3F31',
        },
        rose: {
          paper: '#EBE5E0',
          light: '#F3EFEA',
          DEFAULT: '#E3D7D0',
          medium: '#B89F93',
          dark: '#7A5B50',
        },
        brown: {
          light: '#9E8472',
          DEFAULT: '#755C4B',
          dark: '#513D30',
          deep: '#36271D',
          ink: '#261B14',
        },
        tape: {
          DEFAULT: 'rgba(238, 233, 222, 0.85)',
          taupe: 'rgba(215, 203, 189, 0.75)',
          sage: 'rgba(208, 211, 200, 0.75)',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans Arabic"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        hand: ['"Amiri"', 'serif'],
      },
      boxShadow: {
        'paper-sm': '0 2px 5px -1px rgba(78, 63, 49, 0.08), 0 1px 3px -1px rgba(78, 63, 49, 0.05)',
        'paper': '0 8px 20px -3px rgba(78, 63, 49, 0.10), 0 3px 6px -2px rgba(78, 63, 49, 0.06)',
        'paper-lg': '0 16px 30px -4px rgba(78, 63, 49, 0.12), 0 6px 12px -3px rgba(78, 63, 49, 0.08)',
        'paper-pinned': '0 18px 36px -6px rgba(78, 63, 49, 0.16), 0 8px 16px -4px rgba(78, 63, 49, 0.08)',
        'tape': '0 1px 3px rgba(78, 63, 49, 0.15)',
      },
      borderRadius: {
        'torn': '2px 3px 2px 4px',
        'card': '6px',
      }
    },
  },
  plugins: [],
}
