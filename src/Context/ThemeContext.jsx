import React, { createContext, useState, useEffect } from "react";

/* ThemeContext Export */
export const ThemeContext = createContext();

/* ThemeProvider Component Export */
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // INITIAL THEME — safe way (no setState inside effect)
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "dark";
  });

 
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
