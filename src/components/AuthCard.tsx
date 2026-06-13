"use client";

import { memo, ReactNode } from "react";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const AuthCard = memo(function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className="w-full animate-scale-in">
      {/* Decorative Top Border */}
      <div className="h-1 bg-gradient-to-r from-[#ff6b35] via-[#ff8c61] to-[#ffa07a] rounded-t-2xl" />

      {/* Main Card */}
      <div className="glass rounded-b-2xl overflow-hidden border border-white/10">
        {/* Header Section */}
        <div className="px-8 pt-8 pb-6 border-b border-white/10 bg-gradient-to-br from-white/5 to-transparent">
          <h1 className="text-3xl font-bold text-white mb-2 font-[var(--font-playfair)]">
            {title}
          </h1>
          {subtitle && <p className="text-[#a0a0b0] text-sm">{subtitle}</p>}
        </div>

        {/* Content Section */}
        <div className="px-8 py-8">{children}</div>

        {/* Footer Section */}
        {footer && (
          <div className="px-8 py-6 border-t border-white/10 bg-white/[0.02]">
            {footer}
          </div>
        )}
      </div>

      {/* Decorative Bottom Accent */}
      <div className="h-1 bg-gradient-to-r from-[#ffa07a] via-[#ff8c61] to-[#ff6b35] rounded-b-full mt-4 opacity-60" />
    </div>
  );
});

export default AuthCard;
