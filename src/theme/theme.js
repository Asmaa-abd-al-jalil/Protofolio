import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: { main: mode === 'light' ? '#8b0b8b' : '#c911ee' },
    background: {
      default: mode === 'light' ? '#fdfaff' : '#0a0a0a',
      paper: mode === 'light' ? '#ffffff' : '#121212',
    },
    text: {
      primary: mode === 'light' ? '#1a1a1a' : '#ffffff',
      secondary: mode === 'light' ? '#555555' : '#b0b0b0',
    },
  },
  typography: {
    fontFamily: '"Cairo", "Arial", sans-serif',
    h3: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
});