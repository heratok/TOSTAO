"use client";

import { memo } from "react";

interface LogoProps {
  size?: "small" | "medium" | "large";
  variant?: "light" | "dark";
  showText?: boolean;
}

const Logo = memo(function Logo({
  size = "medium",
  variant = "dark",
  showText = true,
}: LogoProps) {
  const sizeMap = {
    small: {
      container: "w-10 h-10",
      text: "text-xl",
      icon: "w-5 h-5",
    },
    medium: {
      container: "w-14 h-14",
      text: "text-2xl",
      icon: "w-7 h-7",
    },
    large: {
      container: "w-20 h-20",
      text: "text-4xl",
      icon: "w-10 h-10",
    },
  };

  const textColor =
    variant === "light"
      ? "text-gray-700 dark:text-white"
      : "text-gray-900 dark:text-white";

  return (
    <div className="flex items-center gap-3 group">
      {/* Animated Logo Container */}
      <div
        className={`${sizeMap[size].container} relative rounded-2xl overflow-hidden transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 bg-gradient-to-br from-blue-500 to-blue-700 dark:from-blue-600 dark:to-blue-800`}
      >
        {/* Animated shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

        {/* Coffee Toast Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className={`${sizeMap[size].icon} text-white drop-shadow-lg`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Toast/Food shape */}
            <path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" />
            <path d="M2 8h20" />
            <path d="M8 4h8v4H8V4z" />
            {/* Steam lines */}
            <path d="M9 2v2" className="opacity-60" />
            <path d="M12 1v3" className="opacity-80" />
            <path d="M15 2v2" className="opacity-60" />
          </svg>
        </div>

        {/* Glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-blue-500/20 blur-xl" />
      </div>

      {/* Text */}
      {showText && (
        <div className="flex flex-col">
          <span
            className={`${sizeMap[size].text} font-bold ${textColor} font-[var(--font-bebas)] tracking-wider uppercase transition-colors duration-300`}
          >
            TOSTAO
          </span>
          <span className="text-xs text-gray-600 dark:text-gray-400 -mt-1 tracking-widest uppercase text-[10px] transition-colors duration-300">
            Sistema POS
          </span>
        </div>
      )}
    </div>
  );
});

export default Logo;
