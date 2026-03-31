import React, { createContext, useContext, useState } from 'react';

const darkTheme = {
  background: '#0a0a0f',
  card: '#161621',
  cardBorder: '#334155',
  surfaceElevated: '#1e1e2e',
  primary: '#6366f1',
  primaryLight: '#818cf8',
  secondary: '#a855f7',
  accent: '#f59e0b',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  xpColor: '#fbbf24',
  statStr: '#ef4444',
  statInt: '#3b82f6',
  statSoc: '#10b981',
  statProd: '#f59e0b',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  
  return (
    <ThemeContext.Provider value={{ theme: darkTheme, isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
