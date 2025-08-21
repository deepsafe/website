import type { Config } from 'tailwindcss';

export default <Partial<Config>>{
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1440px',
    },
    extend: {
      colors: {
        main: {
          DEFAULT: '#6840c0',
          50: '#f5f5fd',
          100: '#eeecfb',
          200: '#dfdcf8',
          300: '#c6bff3',
          400: '#a99bea',
          500: '#8a72e0',
          600: '#7953d4',
          700: '#6840c0',
          800: '#5836a1',
          900: '#492e84',
          950: '#2c1c59',
        },
        dark: '#1a1a1a',
        light: '#f7f8fa',
      },
      screens: {
        sm: '480px',
        md: '768px',
        lg: '976px',
        xl: '1200px',
      },
      container: {
        padding: {
          DEFAULT: '0',
        },
        screens: {
          md: '728px',
          lg: '984px',
          xl: '1240px',
        },
      },
      aspectRatio: {
        auto: 'auto',
        square: '1 / 1',
        video: '16 / 9',
      },
      fontFamily: {
        sans: ['Poppins'],
      },

    },
  },
};
