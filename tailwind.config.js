/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pharmacy green + fresh lime. All text pairings checked at ≥4.5:1.
        brand: {
          50: '#EEF8F1',
          100: '#D7EFDF',
          200: '#B0DFC1',
          300: '#7FC89C',
          400: '#4AAB74',
          500: '#23905A',
          600: '#147446',
          700: '#0F5D39',
          800: '#0D4A2F',
          900: '#0B3B26',
          950: '#05231A',
        },
        lime: { DEFAULT: '#C8F169', soft: '#F1FBD9', deep: '#A8D94A' },
        mint: '#EEF6F0',
        cream: '#FBFBF7',
        ink: { DEFAULT: '#0E1F18', soft: '#4B5C55' },
        primary: {
          50: '#eff8ff',
          100: '#dcefff',
          200: '#b6e0ff',
          300: '#78c8ff',
          400: '#33abff',
          500: '#0a8ff2',
          600: '#0881DE',
          700: '#0567b3',
          800: '#08548f',
          900: '#0c4571',
          950: '#082b48',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        aurora:
          'radial-gradient(60% 50% at 20% 20%, rgba(8,129,222,0.16) 0%, rgba(8,129,222,0) 60%), radial-gradient(50% 40% at 85% 15%, rgba(51,171,255,0.14) 0%, rgba(51,171,255,0) 60%), radial-gradient(45% 45% at 90% 80%, rgba(8,84,143,0.10) 0%, rgba(8,84,143,0) 60%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(8,129,222,0.08), 0 8px 30px -8px rgba(8,129,222,0.25)',
        card: '0 2px 8px -2px rgba(15,23,42,0.06), 0 12px 32px -12px rgba(15,23,42,0.10)',
        soft: '0 1px 2px rgba(14,31,24,0.04), 0 12px 40px -12px rgba(14,31,24,0.14)',
        float: '0 18px 50px -12px rgba(11,59,38,0.30)',
      },
      // Short viewports (e.g. 1366×768 laptops): used to tighten the hero so it fits one screen.
      screens: {
        short: { raw: '(max-height: 820px)' },
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  // Tailwind's preflight loads after Chakra's styles and its
  // `button { background-color: transparent }` rule wipes out every Chakra
  // button background. Chakra's own CSS reset covers the same ground.
  corePlugins: {
    preflight: false,
  },
  // `hover:` only applies on devices that can actually hover, so taps don't leave sticky hover states.
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
}
