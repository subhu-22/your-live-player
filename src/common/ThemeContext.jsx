import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

/**
 * ThemeProvider responsibilities:
 * - manage themeMode: "light" | "dark" | "ancient"
 * - manage accentColor
 * - apply CSS custom properties (and `dark` class) to document.documentElement
 * - persist to localStorage
 */
export const ThemeProvider = ({ children }) => {
  // Load persisted values or defaults
  const [themeMode, setThemeMode] = useState(
    () => localStorage.getItem("themeMode") || "light"
  );
  const [accentColor, setAccentColor] = useState(
    () => localStorage.getItem("accentColor") || "#3b82f6"
  );

  // Apply theme mode -> toggle 'dark' class and set base variables
  useEffect(() => {
    // We want Tailwind `dark:` to work when class 'dark' is on <html>
    if (themeMode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Apply CSS variables for base colors depending on themeMode
    if (themeMode === "ancient") {
      // Example "ancient" palette: warm paper + muted accent (feel free to tweak)
      document.documentElement.style.setProperty("--bg-primary", "#f5efe6");
      document.documentElement.style.setProperty("--text-primary", "#2b2b1f");
      document.documentElement.style.setProperty("--bg-secondary", "#efe6d9");
      // don't override --accent-color here; we'll still use accentColor
    } else if (themeMode === "dark") {
      document.documentElement.style.setProperty("--bg-primary", "#0f1724"); // darker than tailwind default
      document.documentElement.style.setProperty("--text-primary", "#f8fafc");
      document.documentElement.style.setProperty("--bg-secondary", "#111827");
    } else {
      // light
      document.documentElement.style.setProperty("--bg-primary", "#ffffff");
      document.documentElement.style.setProperty("--text-primary", "#000000");
      document.documentElement.style.setProperty("--bg-secondary", "#f3f4f6");
    }

    // Persist
    localStorage.setItem("themeMode", themeMode);
  }, [themeMode]);

  // Apply accent color variable and persist
  useEffect(() => {
    document.documentElement.style.setProperty("--accent-color", accentColor);
    localStorage.setItem("accentColor", accentColor);
  }, [accentColor]);

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        setThemeMode,
        isDark: themeMode === "dark",
        accentColor,
        setAccentColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
