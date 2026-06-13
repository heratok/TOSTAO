"use client";

import { memo } from "react";

interface FormInputProps {
  label: string;
  type: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

const FormInput = memo(function FormInput({
  label,
  type,
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
}: FormInputProps) {
  return (
    <div className="space-y-2 animate-fade-in">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
      >
        {label}
        {required && (
          <span className="text-red-500 dark:text-red-400 ml-1">*</span>
        )}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 font-[var(--font-dm-sans)] 
          bg-white dark:bg-[#1a1a25] text-gray-900 dark:text-white
          ${
            error
              ? "border-red-400 dark:border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
              : "border-gray-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-[#ff6b35] focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-[#ff6b35]/20 hover:border-gray-300 dark:hover:border-white/20"
          }
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-text"}
          focus:outline-none placeholder:text-gray-400 dark:placeholder:text-[#6b6b7b]
        `}
      />
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 font-medium animate-pulse flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-red-600 dark:bg-red-400" />
          {error}
        </p>
      )}
    </div>
  );
});

export default FormInput;
