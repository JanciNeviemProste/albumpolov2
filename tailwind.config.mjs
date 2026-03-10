/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        sepia: {
          50: '#faf6f1',
          100: '#f0e6d6',
          200: '#e0cdb3',
          300: '#c9a97a',
          400: '#b08d5a',
          500: '#8b6914',
          600: '#6b4f10',
          700: '#4a3508',
          800: '#2d1f04',
          900: '#1a1202',
        },
        parchment: '#f5eed6',
        gold: '#c9a84c',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
