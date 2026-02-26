"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeNav() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeToggle = () => {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
  };

  return (
    <nav className="theme-nav">
      <span className="theme-nav__title">Fundapica</span>
      <label className="theme-switch">
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={handleThemeToggle}
          aria-label="Cambiar modo claro y oscuro"
        />
        <span className="theme-switch__track">
          <span className="theme-switch__knob" />
        </span>
      </label>
    </nav>
  );
}
