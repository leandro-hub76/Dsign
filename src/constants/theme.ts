import { darkColors, lightColors } from './colors';


const base = {

  spacing: {
    xs: 10,
    sm: 12,
    md: 15,
    lg: 20,
    xl: 25, 
  },

  radius: {
    sm: 16, 
    md: 16,
    lg: 16, 
    full: 999, 
  },
  // 
  text: {
    display: 32, 
    title: 20, 
    subtitle: 16, 
    heading: 16, 
    body: 14, 
    small: 12, 
    caption: 12, 
  },
};

export const lightTheme = { colors: lightColors, ...base };
export const darkTheme = { colors: darkColors, ...base };

export type Theme = typeof lightTheme;
