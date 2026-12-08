/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        civic: {
          50: '#eef5f7',
          100: '#d3e6ea',
          200: '#a7ccd6',
          300: '#75aebd',
          400: '#4a8fa2',
          500: '#2f7286',
          600: '#215a6d',
          700: '#193F52',
          800: '#122E3D',
          900: '#0B1F2A'
        },
        signal: {
          50: '#ecfdf7',
          100: '#d1faec',
          200: '#a4f4da',
          300: '#6ee8c3',
          400: '#37d3a5',
          500: '#14b88a',
          600: '#0c9670',
          700: '#0b785c',
          800: '#0c5f4a',
          900: '#0b4e3d'
        },
        amber: {
          50: '#fffaeb',
          400: '#f5b642',
          500: '#e89b1f',
          600: '#c67c11'
        },
        coral: {
          400: '#f0664f',
          500: '#e14a34',
          600: '#c53a27'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,31,42,0.04), 0 4px 16px rgba(11,31,42,0.06)',
        cardHover: '0 4px 8px rgba(11,31,42,0.06), 0 12px 32px rgba(11,31,42,0.10)'
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    }
  },
  plugins: []
};
