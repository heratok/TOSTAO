"use client";

import { memo } from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: "orange" | "amber" | "yellow" | "red" | "green" | "blue";
}

const colorStyles = {
  orange: {
    bg: "from-[#ff6b35] to-[#ff8c61]",
    glow: "shadow-[#ff6b35]/30",
  },
  amber: {
    bg: "from-[#f59e0b] to-[#fbbf24]",
    glow: "shadow-[#f59e0b]/30",
  },
  yellow: {
    bg: "from-[#eab308] to-[#fde047]",
    glow: "shadow-[#eab308]/30",
  },
  red: {
    bg: "from-[#ef4444] to-[#f87171]",
    glow: "shadow-[#ef4444]/30",
  },
  green: {
    bg: "from-[#22c55e] to-[#4ade80]",
    glow: "shadow-[#22c55e]/30",
  },
  blue: {
    bg: "from-[#3b82f6] to-[#60a5fa]",
    glow: "shadow-[#3b82f6]/30",
  },
};

export const StatCard = memo(
  ({ title, value, icon: Icon, trend, color = "blue" }: StatCardProps) => {
    const styles = colorStyles[color];

    return (
      <div className="group bg-white dark:bg-gray-900/50 dark:backdrop-blur-xl rounded-2xl p-6 hover:shadow-lg dark:border dark:border-white/5 transition-all duration-300 hover:scale-105 cursor-pointer">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {title}
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white font-[var(--font-playfair)] mb-3">
              {value}
            </p>

            {trend && (
              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg ${trend.isPositive ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400" : "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400"}`}
                >
                  {trend.isPositive ? (
                    <TrendingUp size={14} />
                  ) : (
                    <TrendingDown size={14} />
                  )}
                  <span className="text-sm font-semibold">
                    {Math.abs(trend.value)}%
                  </span>
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  vs. mes anterior
                </span>
              </div>
            )}
          </div>

          <div
            className={`w-14 h-14 bg-gradient-to-br ${styles.bg} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
          >
            <Icon size={28} className="text-white" />
          </div>
        </div>

        {/* Decorative line */}
        <div className="mt-4 h-1 w-full bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
          <div
            className={`h-full w-2/3 bg-gradient-to-r ${styles.bg} rounded-full`}
          />
        </div>
      </div>
    );
  },
);

StatCard.displayName = "StatCard";
