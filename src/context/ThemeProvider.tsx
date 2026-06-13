"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/useThemeStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  useEffect(() => {
    // Aplicar tema al montar
    const html = document.documentElement;
    html.classList.remove("light", "dark");
    html.classList.add(theme);
    html.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    // Detectar preferencia del sistema al inicio
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const stored = localStorage.getItem("tostao-theme-storage");

    if (!stored) {
      setTheme(prefersDark ? "dark" : "light");
    }
  }, [setTheme]);

  return <>{children}</>;
}
