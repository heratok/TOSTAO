"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ShoppingCart, FileText, DollarSign, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { useSalesStore } from "@/store/useSalesStore";
import { useAuthStore } from "@/store/useAuthStore";
import { salesApi } from "@/lib/api";
import { useState } from "react";

export default function EmployeeDashboard() {
  const { user } = useAuthStore();
  const sales = useSalesStore((s) => s.sales);
  const fetchMySales = useSalesStore((s) => s.fetchMySales);
  const [todayTotal, setTodayTotal] = useState(0);

  useEffect(() => {
    if (user) void fetchMySales(user.id);
    void salesApi.getTodayTotal().then((r) => setTodayTotal(r.total)).catch(() => undefined);
  }, [user, fetchMySales]);

  const mySales = user ? sales.filter((s) => s.employeeId === user.id) : [];
  const myTotalSales = mySales.reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
          Panel de Empleado
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Gestiona las ventas del día
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Ventas del Día (Total)"
          value={`$${todayTotal.toLocaleString("es-CO")}`}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Mis Ventas"
          value={mySales.length}
          icon={ShoppingCart}
          color="blue"
        />
        <StatCard
          title="Total Mis Ventas"
          value={`$${myTotalSales.toLocaleString("es-CO")}`}
          icon={TrendingUp}
          color="orange"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">
          Acciones Rápidas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/employee/sales/new"
            className="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingCart size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Registrar Venta
                </h3>
                <p className="text-blue-100 text-sm">Crear nueva transacción</p>
              </div>
            </div>
            <p className="text-white/90">
              Procesa una nueva venta seleccionando productos del inventario
            </p>
          </Link>

          <Link
            href="/employee/sales/history"
            className="group bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <FileText size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Historial de Ventas
                </h3>
                <p className="text-purple-100 text-sm">
                  Ver transacciones anteriores
                </p>
              </div>
            </div>
            <p className="text-white/90">
              Consulta el historial completo de todas tus ventas realizadas
            </p>
          </Link>
        </div>
      </div>

      {/* Recent Sales */}
      {mySales.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">
            Ventas Recientes
          </h2>
          <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 overflow-hidden">
            <div className="divide-y divide-gray-200 dark:divide-white/10">
              {mySales.slice(0, 5).map((sale) => (
                <div
                  key={sale.id}
                  className="p-6 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        Venta #{sale.id}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {sale.items.length} producto(s) -{" "}
                        {new Date(sale.date).toLocaleString("es-CO")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                        ${sale.total.toLocaleString("es-CO")}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                        {sale.paymentMethod === "cash"
                          ? "Efectivo"
                          : sale.paymentMethod === "card"
                            ? "Tarjeta"
                            : "Transferencia"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
