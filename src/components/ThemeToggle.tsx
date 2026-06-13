"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/store/useThemeStore";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative w-12 h-12 rounded-lg transition-all duration-300
        flex items-center justify-center
        ${
          theme === "dark"
            ? "bg-gray-800 hover:bg-gray-700 text-yellow-400"
            : "bg-gray-200 hover:bg-gray-300 text-blue-600"
        }
      `}
      title={`Cambiar a modo ${theme === "dark" ? "claro" : "oscuro"}`}
    >
      {theme === "dark" ? (
        <Sun size={20} className="animate-fade-in" />
      ) : (
        <Moon size={20} className="animate-fade-in" />
      )}
    </button>
  );
}
