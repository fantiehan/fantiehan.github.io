import { useEffect, useState } from "react";

type Theme = "light" | "dark";

// index.html resolves the initial theme before the paper or the app is painted.
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.classList.contains("dark") ? "dark" : "light");

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be denied even when the initial read succeeded.
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");

  return { theme, toggleTheme, isDark: theme === "dark" };
}
