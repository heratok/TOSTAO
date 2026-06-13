"use client";

import { memo, ReactNode, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { Sidebar } from "./Sidebar";
import { DashboardHeader } from "./DashboardHeader";
import { Menu } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = memo(({ children }: DashboardLayoutProps) => {
  const { user } = useAuthStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] relative transition-colors duration-300">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 dark:bg-blue-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-64 w-64 h-64 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 bg-white dark:bg-[#1a1a25] rounded-xl shadow-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300"
        aria-label="Toggle menu"
      >
        <Menu size={24} />
      </button>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar
        role={user.role}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="lg:ml-64 relative z-10 transition-all duration-300">
        <DashboardHeader />

        <main className="p-4 lg:p-8 bg-gray-50 dark:bg-[#0f1117] min-h-[calc(100vh-80px)]">
          <div className="animate-fade-in pt-12 lg:pt-0">{children}</div>
        </main>
      </div>
    </div>
  );
});

DashboardLayout.displayName = "DashboardLayout";
