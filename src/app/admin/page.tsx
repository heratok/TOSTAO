"use client";

import { useEffect } from "react";
import {
  Package,
  DollarSign,
  ShoppingCart,
  AlertTriangle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { DataTable } from "@/components/dashboard/DataTable";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useSalesStore } from "@/store/useSalesStore";
import { useOrderStore } from "@/store/useOrderStore";
import { salesApi } from "@/lib/api";
import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function AdminDashboard() {
  const products = useInventoryStore((s) => s.products);
  const fetchProducts = useInventoryStore((s) => s.fetchProducts);
  const orders = useOrderStore((s) => s.orders);
  const fetchPending = useOrderStore((s) => s.fetchPending);
  const fetchSales = useSalesStore((s) => s.fetchSales);
  const [todaySales, setTodaySales] = useState(0);

  useEffect(() => {
    void fetchProducts();
    void fetchPending();
    void fetchSales();
    void salesApi.getTodayTotal().then((r) => setTodaySales(r.total)).catch(() => undefined);
  }, [fetchProducts, fetchPending, fetchSales]);

  const totalProducts = products.length;
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const lowStockProducts = products.filter((p) => p.stock <= p.minStock);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-[var(--font-playfair)] mb-2">
            Dashboard <span className="gradient-text">Administrativo</span>
          </h1>
          <p className="text-[#6b6b7b]">Resumen general del sistema TOSTAO</p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 glass rounded-xl">
          <Calendar className="w-5 h-5 text-[#ff6b35]" />
          <span className="text-sm text-[#a0a0b0]">
            {format(new Date(), "EEEE, d 'de' MMMM", { locale: es })}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Ventas del Día"
          value={`$${todaySales.toLocaleString("es-CO")}`}
          icon={DollarSign}
          color="green"
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Productos en Inventario"
          value={totalProducts}
          icon={Package}
          color="orange"
          trend={{ value: 5.2, isPositive: true }}
        />
        <StatCard
          title="Pedidos Pendientes"
          value={pendingOrders.length}
          icon={ShoppingCart}
          color="amber"
        />
        <StatCard
          title="Stock Bajo"
          value={lowStockProducts.length}
          icon={AlertTriangle}
          color="red"
        />
      </div>

      {/* Charts Section - Placeholder for future implementation */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white font-[var(--font-playfair)]">
              Tendencia de Ventas
            </h3>
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5%</span>
            </div>
          </div>
          <div className="h-48 flex items-end justify-around gap-2">
            {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
              <div
                key={i}
                className="w-8 bg-gradient-to-t from-[#ff6b35] to-[#ff8c61] rounded-t-lg opacity-60 hover:opacity-100 transition-all hover:scale-110 cursor-pointer"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="flex justify-around mt-2 text-xs text-[#6b6b7b]">
            <span>Lun</span>
            <span>Mar</span>
            <span>Mie</span>
            <span>Jue</span>
            <span>Vie</span>
            <span>Sab</span>
            <span>Dom</span>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white font-[var(--font-playfair)] mb-6">
            Categorías Populares
          </h3>
          <div className="space-y-4">
            {[
              {
                name: "Bebidas",
                value: 45,
                color: "from-[#ff6b35] to-[#ff8c61]",
              },
              {
                name: "Alimentos",
                value: 30,
                color: "from-[#f59e0b] to-[#fbbf24]",
              },
              {
                name: "Postres",
                value: 15,
                color: "from-[#22c55e] to-[#4ade80]",
              },
              {
                name: "Otros",
                value: 10,
                color: "from-[#6b6b7b] to-[#a0a0b0]",
              },
            ].map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white">{item.name}</span>
                  <span className="text-[#6b6b7b]">{item.value}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Products Table */}
      {lowStockProducts.length > 0 && (
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-[var(--font-playfair)]">
                Productos con Stock Bajo
              </h2>
              <p className="text-sm text-[#6b6b7b]">
                Requiere atención inmediata
              </p>
            </div>
          </div>
          <DataTable
            data={lowStockProducts}
            keyExtractor={(item) => item.id}
            columns={[
              {
                key: "name",
                label: "Producto",
                render: (item) => (
                  <div>
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-[#6b6b7b]">{item.category}</p>
                  </div>
                ),
              },
              {
                key: "stock",
                label: "Stock Actual",
                render: (item) => (
                  <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full font-semibold text-sm border border-red-500/30">
                    {item.stock} unidades
                  </span>
                ),
              },
              {
                key: "minStock",
                label: "Stock Mínimo",
                render: (item) => (
                  <span className="text-[#a0a0b0]">
                    {item.minStock} unidades
                  </span>
                ),
              },
              {
                key: "price",
                label: "Precio",
                render: (item) => (
                  <span className="font-semibold text-green-400">
                    ${item.price.toLocaleString("es-CO")}
                  </span>
                ),
              },
            ]}
          />
        </div>
      )}

      {/* Recent Pending Orders */}
      {pendingOrders.length > 0 && (
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#ff6b35]/20 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-[#ff6b35]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-[var(--font-playfair)]">
                Pedidos Pendientes
              </h2>
              <p className="text-sm text-[#6b6b7b]">Esperando procesamiento</p>
            </div>
          </div>
          <DataTable
            data={pendingOrders}
            keyExtractor={(item) => item.id}
            columns={[
              {
                key: "id",
                label: "ID",
                render: (item) => (
                  <span className="text-[#ff6b35] font-mono">#{item.id}</span>
                ),
              },
              {
                key: "clientName",
                label: "Cliente",
                render: (item) => (
                  <span className="text-white font-medium">
                    {item.clientName}
                  </span>
                ),
              },
              {
                key: "total",
                label: "Total",
                render: (item) => (
                  <span className="font-semibold text-green-400">
                    ${item.total.toLocaleString("es-CO")}
                  </span>
                ),
              },
              {
                key: "date",
                label: "Fecha",
                render: (item) => (
                  <span className="text-[#a0a0b0]">
                    {format(new Date(item.date), "PPp", { locale: es })}
                  </span>
                ),
              },
              {
                key: "status",
                label: "Estado",
                render: () => (
                  <span className="px-3 py-1 bg-[#ff6b35]/20 text-[#ff8c61] rounded-full font-semibold text-sm border border-[#ff6b35]/30">
                    Pendiente
                  </span>
                ),
              },
            ]}
          />
        </div>
      )}
    </div>
  );
}
