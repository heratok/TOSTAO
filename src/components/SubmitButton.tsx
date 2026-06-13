"use client";

import { memo } from "react";

interface SubmitButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "blue";
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
}

const NOOP = () => {};

const SubmitButton = memo(function SubmitButton({
  children,
  onClick = NOOP,
  isLoading = false,
  disabled = false,
  variant = "primary",
  fullWidth = true,
  type = "button",
}: SubmitButtonProps) {
  const isDisabled = disabled || isLoading;

  const baseClasses = `
    relative px-6 py-4 rounded-xl font-semibold text-base
    transition-all duration-300 transform overflow-hidden
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0a0a0f]
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
    hover:scale-[1.02] active:scale-[0.98]
    font-[var(--font-dm-sans)]
  `;

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-[#ff6b35] to-[#ff8c61] text-white
      hover:shadow-xl hover:shadow-[#ff6b35]/30
      focus:ring-[#ff6b35]
    `,
    secondary: `
      bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white border border-gray-300 dark:border-white/10
      hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-400 dark:hover:border-[#ff6b35]/30
      focus:ring-gray-400 dark:focus:ring-white/30
    `,
    blue: `
      bg-gradient-to-r from-blue-600 to-blue-700 text-white
      hover:shadow-xl hover:shadow-blue-500/30
      focus:ring-blue-500
    `,
  };

  const widthClass = fullWidth ? "w-full" : "w-auto";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`${baseClasses} ${variantClasses[variant]} ${widthClass}`}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {isLoading ? (
        <div className="flex items-center justify-center gap-3 relative z-10">
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Cargando...</span>
        </div>
      ) : (
        <span className="relative z-10">{children}</span>
      )}
    </button>
  );
});

export default SubmitButton;
