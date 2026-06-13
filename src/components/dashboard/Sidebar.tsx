"use client";

import { memo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  FileText,
  Store,
  ShoppingBag,
  Truck,
  LogOut,
  X,
  LucideIcon,
} from "lucide-react";
import { useAuthStore, UserRole } from "@/store/useAuthStore";
import Logo from "../Logo";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarProps {
  role: UserRole;
  isOpen?: boolean;
  onClose?: () => void;
}

const roleNavigation: Record<UserRole, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Usuarios", href: "/admin/users", icon: Users },
    { label: "Inventario", href: "/admin/inventory", icon: Package },
    { label: "Reportes", href: "/admin/reports", icon: BarChart3 },
  ],
  employee: [
    { label: "Dashboard", href: "/employee", icon: LayoutDashboard },
    { label: "Nueva Venta", href: "/employee/sales/new", icon: ShoppingCart },
    { label: "Historial", href: "/employee/sales/history", icon: FileText },
  ],
  client: [
    { label: "Inicio", href: "/client", icon: LayoutDashboard },
    { label: "Catálogo", href: "/client/catalog", icon: Store },
    { label: "Mis Pedidos", href: "/client/orders", icon: ShoppingBag },
  ],
  provider: [
    { label: "Dashboard", href: "/provider", icon: LayoutDashboard },
    { label: "Mi Catálogo", href: "/provider/catalog", icon: Truck },
  ],
};

export const Sidebar = memo(
  ({ role, isOpen = false, onClose }: SidebarProps) => {
    const pathname = usePathname();
    const router = useRouter();
    const { logout } = useAuthStore();
    const navItems = roleNavigation[role];

    const handleLogout = () => {
      logout();
      router.push("/login");
    };

    return (
      <aside
        className={`
        w-64 bg-white dark:bg-[#161b22] border-r border-gray-200 dark:border-white/5 min-h-screen 
        fixed left-0 top-0 flex flex-col transition-colors duration-300 z-40
        transform lg:transform-none transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200 dark:border-white/5 flex items-center justify-between">
          <Logo size="small" />
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={20} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="mb-4 px-4">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Menú Principal
            </span>
          </div>

          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-300 group
                    ${
                      isActive
                        ? "bg-blue-100 dark:bg-blue-500/20 text-blue-900 dark:text-blue-300 border border-blue-300 dark:border-blue-500/30"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
                    }
                  `}
                  >
                    <Icon
                      size={20}
                      className={`transition-transform duration-300 ${isActive ? "text-blue-600 dark:text-blue-400" : "group-hover:text-blue-600 dark:group-hover:text-blue-400"} ${isActive ? "" : "group-hover:scale-110"}`}
                    />
                    <span className="font-medium">{item.label}</span>

                    {/* Active indicator */}
                    {isActive && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-200 dark:border-white/5">
          {/* Role Badge */}
          <div className="mb-4 px-4 py-2 rounded-lg bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20">
            <p className="text-xs text-blue-700 dark:text-blue-400 uppercase tracking-wider font-semibold">
              {role}
            </p>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/10 transition-all duration-300 group"
          >
            <LogOut
              size={20}
              className="group-hover:rotate-180 transition-transform duration-300"
            />
            <span className="font-medium">Cerrar Sesión</span>
          </button>

          {/* Version */}
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-white/5 text-center">
            <p className="text-[10px] text-gray-500 dark:text-gray-400">
              TOSTAO POS v1.0.0
            </p>
          </div>
        </div>
      </aside>
    );
  },
);

Sidebar.displayName = "Sidebar";
