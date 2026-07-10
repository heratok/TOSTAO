"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/dashboard/DataTable";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, DollarSign, ShoppingCart, Calendar } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { salesApi, type Sale } from "@/lib/api";

export default function ReportsPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [byDate, setByDate] = useState<Array<{ date: string; total: number; count: number }>>(
    [],
  );
  const [byMethod, setByMethod] = useState<Array<{ method: string; total: number }>>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [all, dates, methods] = await Promise.all([
          salesApi.list(),
          salesApi.getReportByDate(),
          salesApi.getReportByPaymentMethod(),
        ]);
        if (cancelled) return;
        setSales(all);
        setByDate(dates);
        setByMethod(methods);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const salesByDate = byDate.map((d) => ({
    date: format(new Date(d.date), "dd/MM", { locale: es }),
    total: d.total,
    count: d.count,
  }));

  const salesByMethod = byMethod.map((m) => ({
    method:
      m.method === "cash" ? "Efectivo" : m.method === "card" ? "Tarjeta" : "Transferencia",
    total: m.total,
  }));

  const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
  const averageSale = sales.length > 0 ? totalSales / sales.length : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-[var(--font-playfair)] mb-2">
            Reportes de <span className="gradient-text">Ventas</span>
          </h1>
          <p className="text-[#6b6b7b]">Análisis y estadísticas detalladas</p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 glass rounded-xl">
          <Calendar className="w-5 h-5 text-[#ff6b35]" />
          <span className="text-sm text-[#a0a0b0]">
            {format(new Date(), "MMMM yyyy", { locale: es })}
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Ventas Totales"
          value={`$${totalSales.toLocaleString("es-CO")}`}
          icon={DollarSign}
          color="green"
          trend={{ value: 15.3, isPositive: true }}
        />

        <StatCard
          title="Total Transacciones"
          value={sales.length}
          icon={ShoppingCart}
          color="orange"
          trend={{ value: 8.2, isPositive: true }}
        />

        <StatCard
          title="Promedio por Venta"
          value={`$${Math.round(averageSale).toLocaleString("es-CO")}`}
          icon={TrendingUp}
          color="amber"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Date */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 font-[var(--font-playfair)]">
            Ventas por Fecha
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesByDate}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
              />
              <XAxis
                dataKey="date"
                stroke="#6b6b7b"
                style={{ fontSize: "12px" }}
              />
              <YAxis
                stroke="#6b6b7b"
                style={{ fontSize: "12px" }}
                tickFormatter={(value: number) =>
                  `$${(value / 1000).toFixed(0)}k`
                }
              />
              <Tooltip
                formatter={(value) => [
                  `$${Number(value).toLocaleString("es-CO")}`,
                  "Total",
                ]}
                contentStyle={{
                  backgroundColor: "#1a1a25",
                  border: "1px solid rgba(255,107,53,0.3)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#ff6b35"
                strokeWidth={3}
                dot={{ fill: "#ff6b35", r: 5 }}
                activeDot={{ r: 7, fill: "#ff8c61" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sales by Payment Method */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 font-[var(--font-playfair)]">
            Ventas por Método de Pago
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesByMethod}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
              />
              <XAxis
                dataKey="method"
                stroke="#6b6b7b"
                style={{ fontSize: "12px" }}
              />
              <YAxis
                stroke="#6b6b7b"
                style={{ fontSize: "12px" }}
                tickFormatter={(value: number) =>
                  `$${(value / 1000).toFixed(0)}k`
                }
              />
              <Tooltip
                formatter={(value) => [
                  `$${Number(value).toLocaleString("es-CO")}`,
                  "Total",
                ]}
                contentStyle={{
                  backgroundColor: "#1a1a25",
                  border: "1px solid rgba(255,107,53,0.3)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="total" fill="#ff6b35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales Table */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#ff6b35]/20 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-[#ff6b35]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white font-[var(--font-playfair)]">
              Historial de Ventas
            </h2>
            <p className="text-sm text-[#6b6b7b]">
              Todas las transacciones registradas
            </p>
          </div>
        </div>

        <DataTable
          data={sales}
          keyExtractor={(item) => item.id}
          isLoading={isLoading}
          emptyMessage="No hay ventas registradas."
          columns={[
            {
              key: "id",
              label: "ID",
              render: (item) => (
                <span className="text-[#ff6b35] font-mono">#{item.id}</span>
              ),
            },
            {
              key: "employeeName",
              label: "Empleado",
              render: (item) => (
                <span className="text-white font-medium">
                  {item.employeeName}
                </span>
              ),
            },
            {
              key: "items",
              label: "Productos",
              render: (item) => (
                <span className="text-sm text-[#a0a0b0]">
                  {item.items.length} producto(s)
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
              key: "paymentMethod",
              label: "Método Pago",
              render: (item) => {
                const methods: Record<string, string> = {
                  cash: "Efectivo",
                  card: "Tarjeta",
                  transfer: "Transferencia",
                };
                const colors: Record<string, string> = {
                  cash: "bg-green-500/20 text-green-400 border-green-500/30",
                  card: "bg-blue-500/20 text-blue-400 border-blue-500/30",
                  transfer:
                    "bg-[#ff6b35]/20 text-[#ff8c61] border-[#ff6b35]/30",
                };
                return (
                  <span
                    className={`px-3 py-1 rounded-full font-semibold text-sm border ${colors[item.paymentMethod] || colors.cash}`}
                  >
                    {methods[item.paymentMethod] || item.paymentMethod}
                  </span>
                );
              },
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
          ]}
        />
      </div>
    </div>
  );
}
