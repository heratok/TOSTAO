"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Logo from "@/components/Logo";
import { useAuthStore } from "@/store/useAuthStore";
import {
  Store,
  ShoppingCart,
  Package,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const roleRoutes = {
  admin: "/admin",
  employee: "/employee",
  client: "/client",
  provider: "/provider",
};

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      router.push(roleRoutes[user.role]);
    }
  }, [isAuthenticated, user, router]);

  const features = [
    {
      icon: Package,
      title: "Gestión de Inventario",
      description:
        "Control completo de productos y stock en tiempo real con alertas inteligentes",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: ShoppingCart,
      title: "Sistema de Ventas",
      description:
        "Registra y gestiona todas tus transacciones con flujo optimizado",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: TrendingUp,
      title: "Reportes y Análisis",
      description:
        "Visualiza métricas avanzadas y estadísticas de ventas en tiempo real",
      color: "from-yellow-500 to-amber-500",
    },
    {
      icon: Store,
      title: "Multi-Usuario",
      description:
        "Roles diferenciados para admin, empleados, clientes y proveedores",
      color: "from-red-500 to-pink-500",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-20 -left-40 w-96 h-96 bg-[#ff6b35]/20 rounded-full blur-[120px] animate-blob" />
        <div
          className="absolute bottom-20 -right-40 w-96 h-96 bg-[#ff8c61]/15 rounded-full blur-[120px] animate-blob"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff6b35]/10 rounded-full blur-[150px] animate-pulse" />

        {/* Grid Pattern */}
        <div className="deco-grid opacity-50" />

        {/* Floating Elements */}
        <div className="absolute top-40 right-20 w-2 h-2 bg-[#ff6b35] rounded-full animate-float" />
        <div
          className="absolute top-60 right-40 w-3 h-3 bg-[#ff8c61] rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-40 left-20 w-2 h-2 bg-[#ffa07a] rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="flex justify-center mb-8 animate-fade-in">
            <Logo size="large" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-[#ff6b35]" />
            <span className="text-sm text-[#a0a0b0]">
              Sistema POS Profesional
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up font-[var(--font-playfair)]">
            <span className="text-white">Gestión</span>
            <br />
            <span className="gradient-text">Sin Límites</span>
          </h1>

          <p className="text-xl md:text-2xl text-[#a0a0b0] mb-12 max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Sistema Integral de Gestión de Inventario y Ventas diseñado para
            impulsar tu negocio
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-2">
            <button
              onClick={() => router.push("/login")}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#ff6b35] to-[#ff8c61] text-white rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#ff6b35]/30"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Acceder al Sistema
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff8c61] to-[#ffa07a] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={() => router.push("/register")}
              className="px-8 py-4 bg-white/5 text-white rounded-xl font-semibold text-lg border border-white/10 hover:bg-white/10 hover:border-[#ff6b35]/50 transition-all duration-300"
            >
              Crear Cuenta
            </button>
          </div>
        </div>

        {/* Features Grid - Asymmetric Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative glass rounded-2xl p-6 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                >
                  <Icon size={28} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2 font-[var(--font-playfair)]">
                  {feature.title}
                </h3>
                <p className="text-[#a0a0b0] text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="w-5 h-5 text-[#ff6b35]" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Roles Section - Glass Card */}
        <div className="relative glass-strong rounded-3xl p-12 max-w-5xl mx-auto animate-fade-in-up overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff6b35]/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#ff8c61]/10 rounded-full blur-[60px]" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-[var(--font-playfair)] text-center">
              Roles del <span className="gradient-text">Sistema</span>
            </h2>
            <p className="text-[#a0a0b0] text-center mb-12 max-w-xl mx-auto">
              Cada usuario tiene acceso a herramientas específicas según su rol
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  role: "Administrador",
                  description:
                    "Control total del sistema, gestión de usuarios, inventario y reportes detallados",
                  icon: "01",
                },
                {
                  role: "Empleado",
                  description:
                    "Registro de ventas y consulta de historial de transacciones en tiempo real",
                  icon: "02",
                },
                {
                  role: "Cliente",
                  description:
                    "Exploración de catálogo completo y gestión de pedidos personales",
                  icon: "03",
                },
                {
                  role: "Proveedor",
                  description:
                    "Registro de productos ofrecidos y gestión de cotizaciones",
                  icon: "04",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group flex gap-5 p-5 rounded-xl bg-white/5 border border-white/5 hover:border-[#ff6b35]/30 hover:bg-white/[0.07] transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff6b35]/20 to-[#ff8c61]/20 flex items-center justify-center border border-[#ff6b35]/20 group-hover:scale-110 transition-transform">
                    <span className="text-[#ff6b35] font-bold font-[var(--font-bebas)] text-lg">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1 text-lg">
                      {item.role}
                    </h3>
                    <p className="text-[#6b6b7b] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-white/10 text-center">
          <div className="flex justify-center mb-6">
            <Logo size="small" showText={false} />
          </div>
          <p className="text-[#6b6b7b] text-sm">
            © 2026 TOSTAO POS System. Todos los derechos reservados.
          </p>
        </footer>
      </div>
    </main>
  );
}
