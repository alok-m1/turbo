/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "../../apps/*/src/**/*.{js,ts,jsx,tsx}",
    "../../packages/*/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          1000: 'var(--color-blue-1000)',
        },
        purple: {
          1000: 'var(--color-purple-1000)',
        },
        red: {
          1000: 'var(--color-red-1000)',
        },
      },
      spacing: {
        '18': 'var(--spacing-18)',
        '88': 'var(--spacing-88)',
      },
      fontSize: {
        '2xs': 'var(--font-size-2xs)',
        '3xl': 'var(--font-size-3xl)',
      },
      borderRadius: {
        'xl': 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
      },
      boxShadow: {
        'soft': 'var(--shadow-soft)',
        'medium': 'var(--shadow-medium)',
      },
    },
  },
  plugins: [],
}
