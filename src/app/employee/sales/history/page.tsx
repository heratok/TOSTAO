"use client";

import { useEffect } from "react";
import { useSalesStore } from "@/store/useSalesStore";
import { useAuthStore } from "@/store/useAuthStore";
import { DataTable } from "@/components/dashboard/DataTable";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { FileText } from "lucide-react";

export default function SalesHistoryPage() {
  const { user } = useAuthStore();
  const sales = useSalesStore((s) => s.sales);
  const isLoading = useSalesStore((s) => s.isLoading);
  const fetchMySales = useSalesStore((s) => s.fetchMySales);

  useEffect(() => {
    if (user) void fetchMySales(user.id);
  }, [user, fetchMySales]);

  const mySales = user ? sales.filter((s) => s.employeeId === user.id) : [];

  const paymentMethods: Record<string, { label: string; color: string }> = {
    cash: {
      label: "Efectivo",
      color:
        "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400",
    },
    card: {
      label: "Tarjeta",
      color: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400",
    },
    transfer: {
      label: "Transferencia",
      color:
        "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400",
    },
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 rounded-2xl flex items-center justify-center shadow-lg">
          <FileText size={32} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Historial de Ventas
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {mySales.length} venta(s) registrada(s)
          </p>
        </div>
      </div>

      {mySales.length === 0 ? (
        <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-12 text-center">
          <FileText
            size={64}
            className="text-gray-300 dark:text-gray-600 mx-auto mb-4"
          />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No hay ventas registradas
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Todavía no has realizado ninguna venta
          </p>
        </div>
      ) : (
        <DataTable
          data={mySales}
          keyExtractor={(item) => item.id}
          isLoading={isLoading}
          emptyMessage="Aun no has realizado ninguna venta."
          columns={[
            {
              key: "id",
              label: "ID",
              render: (item) => (
                <span className="font-mono font-semibold text-blue-900 dark:text-blue-400">
                  #{item.id}
                </span>
              ),
            },
            {
              key: "items",
              label: "Productos",
              render: (item) => (
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {item.items.length} producto(s)
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.items
                      .slice(0, 2)
                      .map((i) => i.productName)
                      .join(", ")}
                    {item.items.length > 2 && "..."}
                  </p>
                </div>
              ),
            },
            {
              key: "total",
              label: "Total",
              render: (item) => (
                <span className="text-lg font-bold text-green-700 dark:text-green-400">
                  ${item.total.toLocaleString("es-CO")}
                </span>
              ),
            },
            {
              key: "paymentMethod",
              label: "Método Pago",
              render: (item) => {
                const method = paymentMethods[item.paymentMethod];
                return (
                  <span
                    className={`px-3 py-1 ${method.color} rounded-full font-semibold text-sm`}
                  >
                    {method.label}
                  </span>
                );
              },
            },
            {
              key: "date",
              label: "Fecha y Hora",
              render: (item) => (
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {format(new Date(item.date), "PPP", { locale: es })}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {format(new Date(item.date), "p", { locale: es })}
                  </p>
                </div>
              ),
            },
          ]}
        />
      )}
    </div>
  );
}
