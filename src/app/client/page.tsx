"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Store, ShoppingBag, Package } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { useOrderStore } from "@/store/useOrderStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useInventoryStore } from "@/store/useInventoryStore";

export default function ClientDashboard() {
  const { user } = useAuthStore();
  const orders = useOrderStore((s) => s.orders);
  const cart = useOrderStore((s) => s.cart);
  const fetchMyOrders = useOrderStore((s) => s.fetchMyOrders);
  const products = useInventoryStore((s) => s.products);
  const fetchProducts = useInventoryStore((s) => s.fetchProducts);

  useEffect(() => {
    if (user) void fetchMyOrders(user.id);
    void fetchProducts();
  }, [user, fetchMyOrders, fetchProducts]);

  const myOrders = user ? orders.filter((o) => o.clientId === user.id) : [];
  const totalSpent = myOrders.reduce((sum, order) => sum + order.total, 0);
  const availableProducts = products.filter((p) => p.stock > 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
          Panel de Cliente
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Bienvenido a tu cuenta
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Mis Pedidos"
          value={myOrders.length}
          icon={ShoppingBag}
          color="blue"
        />
        <StatCard
          title="Total Gastado"
          value={`$${totalSpent.toLocaleString("es-CO")}`}
          icon={Package}
          color="green"
        />
        <StatCard
          title="En Carrito"
          value={cart.length}
          icon={Store}
          color="orange"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">
          ¿Qué deseas hacer?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/client/catalog"
            className="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Store size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Explorar Catálogo
                </h3>
                <p className="text-blue-100 text-sm">
                  {availableProducts.length} productos disponibles
                </p>
              </div>
            </div>
            <p className="text-white/90">
              Descubre nuestros productos y agrega a tu carrito
            </p>
          </Link>

          <Link
            href="/client/orders"
            className="group bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingBag size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Mis Pedidos
                </h3>
                <p className="text-purple-100 text-sm">
                  {myOrders.length} pedido(s) realizado(s)
                </p>
              </div>
            </div>
            <p className="text-white/90">
              Revisa el estado de tus pedidos y compras anteriores
            </p>
          </Link>
        </div>
      </div>

      {/* Recent Orders */}
      {myOrders.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">
            Pedidos Recientes
          </h2>
          <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 overflow-hidden">
            <div className="divide-y divide-gray-200 dark:divide-white/10">
              {myOrders.slice(0, 3).map((order) => {
                const statusColors: Record<string, string> = {
                  pending:
                    "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400",
                  processing:
                    "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400",
                  shipped:
                    "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400",
                  delivered:
                    "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400",
                  cancelled:
                    "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400",
                };
                const statusLabels: Record<string, string> = {
                  pending: "Pendiente",
                  processing: "Procesando",
                  shipped: "Enviado",
                  delivered: "Entregado",
                  cancelled: "Cancelado",
                };

                return (
                  <div
                    key={order.id}
                    className="p-6 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          Pedido #{order.id}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {order.items.length} producto(s) -{" "}
                          {new Date(order.date).toLocaleDateString("es-CO")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-700 dark:text-green-400 mb-2">
                          ${order.total.toLocaleString("es-CO")}
                        </p>
                        <span
                          className={`px-3 py-1 rounded-full font-semibold text-sm ${statusColors[order.status]}`}
                        >
                          {statusLabels[order.status]}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
