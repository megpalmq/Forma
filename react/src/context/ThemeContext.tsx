import React, { createContext, useState, useContext, ReactNode } from "react";

export type Theme = "light" | "dark" | "custom";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");

  // Restore theme and custom colors from localStorage
  React.useEffect(() => {
    const stored = localStorage.getItem("forma_theme");
    if (stored) setTheme(stored as Theme);

    // If custom theme, restore custom colors
    if (stored === "custom") {
      const customAccent = localStorage.getItem("customAccent") || "#8a77ff";
      const customBg = localStorage.getItem("customBg") || "#f6c8ff";
      document.documentElement.style.setProperty("--accent", customAccent);
      document.documentElement.style.setProperty("--card-bg", customBg);
    }
  }, []);

  React.useEffect(() => {
    localStorage.setItem("forma_theme", theme);
    document.body.classList.toggle("dark-mode", theme === "dark");

    // Always apply custom colors if theme is custom
    if (theme === "custom") {
      const customAccent = localStorage.getItem("customAccent") || "#8a77ff";
      const customBg = localStorage.getItem("customBg") || "#f6c8ff";
      document.documentElement.style.setProperty("--accent", customAccent);
      document.documentElement.style.setProperty("--card-bg", customBg);
    } else {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--card-bg");
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
