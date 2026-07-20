/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00b4cc',
          hover: '#0093a6',
          light: '#e6f7f9',
        },
        dark: {
          DEFAULT: '#1e293b',
          bg: '#0b1523',
        },
        textMain: '#334155',
        textMuted: '#64748b',
        bgSoft: '#f8fafc',
        borderCol: '#e2e8f0',
      },
      fontFamily: {
        outfit: ['var(--font-outfit)', 'sans-serif'],
      },
      boxShadow: {
        'premium-sm': '0 1px 3px rgba(0, 0, 0, 0.05)',
        'premium-md': '0 4px 12px rgba(0, 0, 0, 0.05)',
        'premium-lg': '0 12px 24px rgba(0, 0, 0, 0.08)',
      },
      spacing: {
        '4.5': '1.125rem',
      }
    },
  },
  plugins: [],
}
