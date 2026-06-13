"use client";

import { memo } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Bell, User, Search, Menu } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { ThemeToggle } from "@/components/ThemeToggle";

export const DashboardHeader = memo(() => {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="bg-white dark:bg-[#161b22] border-b border-gray-200 dark:border-white/5 sticky top-0 z-40 transition-colors duration-300">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-[var(--font-playfair)]">
            Panel de Control
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Bienvenido,{" "}
            <span className="text-gray-900 dark:text-gray-300">
              {user?.name}
            </span>
          </p>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5 focus-within:border-blue-400 dark:focus-within:border-blue-500/50 transition-colors">
            <Search size={18} className="text-gray-600 dark:text-gray-400" />
            <input
              type="text"
              placeholder="Buscar..."
              className="bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 outline-none w-48"
            />
          </div>

          {/* Notifications */}
          <button
            className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/5 hover:bg-gray-200 dark:hover:bg-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all relative group"
            aria-label="Notificaciones"
          >
            <Bell
              size={20}
              className="text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
            />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* User Profile */}
          <div className="flex items-center gap-3 px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-lg flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
            <div className="text-sm hidden sm:block">
              <p className="font-semibold text-gray-900 dark:text-white">
                {user?.name}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                {user?.role}
              </p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl border border-red-200 dark:border-red-500/20 hover:bg-red-200 dark:hover:bg-red-500/20 hover:border-red-300 dark:hover:border-red-500/40 transition-all font-medium"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
    </header>
  );
});

DashboardHeader.displayName = "DashboardHeader";
