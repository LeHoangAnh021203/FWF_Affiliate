import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      fontFamily: {
        sans: ['var(--font-roboto)', 'var(--font-geist-sans)', 'var(--font-instrument)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
        'roboto': ['var(--font-roboto)', 'sans-serif'],
        'instrument': ['var(--font-instrument)', 'sans-serif'],
        'instrument-serif': ['var(--font-instrument-serif)', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config

