import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Context create karna
const ThemeContext = createContext();

// 2. Custom Hook
export const useTheme = () => {
  return useContext(ThemeContext);
};

// 3. Provider component
export const ThemeProvider = ({ children }) => {
  // Default theme 'light' rakhenge ya fir jo localStorage mein saved hai
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Jab bhi theme badle, localStorage aur HTML tag update karo
  useEffect(() => {
    localStorage.setItem('theme', theme);
    // document.documentElement matlab <html> tag
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Theme toggle karne ka function
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};