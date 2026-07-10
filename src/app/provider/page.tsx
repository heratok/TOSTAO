"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Truck, Package, Send } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { useProviderStore } from "@/store/useProviderStore";

export default function ProviderDashboard() {
  const items = useProviderStore((s) => s.items);
  const fetchCatalog = useProviderStore((s) => s.fetchCatalog);

  useEffect(() => {
    void fetchCatalog();
  }, [fetchCatalog]);

  const productsOffered = items.length;
  const pendingQuotes = items.filter((i) => !i.submitted).length;
  const totalSent = items.filter((i) => i.submitted).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
          Panel de Proveedor
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Gestiona tus productos y cotizaciones
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Productos Ofrecidos"
          value={productsOffered}
          icon={Package}
          color="blue"
        />
        <StatCard
          title="Pendientes de Envio"
          value={pendingQuotes}
          icon={Send}
          color="orange"
        />
        <StatCard
          title="Catalogos Enviados"
          value={totalSent}
          icon={Truck}
          color="green"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">
          Acciones Rápidas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/provider/catalog"
            className="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Package size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Mi Catálogo
                </h3>
                <p className="text-blue-100 text-sm">Registrar productos</p>
              </div>
            </div>
            <p className="text-white/90">
              Envía tu catálogo de productos disponibles al sistema TOSTAO
            </p>
          </Link>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Send size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Cotizaciones
                </h3>
                <p className="text-purple-100 text-sm">Próximamente</p>
              </div>
            </div>
            <p className="text-white/90">
              Gestiona solicitudes de cotización de productos
            </p>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-blue-50 dark:bg-blue-500/10 border-2 border-blue-200 dark:border-blue-500/20 rounded-2xl p-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Truck size={24} className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 mb-2 font-heading">
              Información para Proveedores
            </h3>
            <p className="text-blue-800 dark:text-blue-300 mb-4">
              Como proveedor registrado en TOSTAO, puedes:
            </p>
            <ul className="space-y-2 text-blue-800 dark:text-blue-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  •
                </span>
                <span>Registrar y actualizar tu catálogo de productos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  •
                </span>
                <span>Enviar cotizaciones y propuestas de precios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  •
                </span>
                <span>Recibir órdenes de compra directamente del sistema</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  •
                </span>
                <span>Gestionar inventario y disponibilidad de productos</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
