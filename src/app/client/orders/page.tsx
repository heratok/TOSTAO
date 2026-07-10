"use client";

import { useState, useEffect } from "react";
import { ShoppingBag, Package, MapPin, AlertCircle } from "lucide-react";
import { DataTable } from "@/components/dashboard/DataTable";
import { Modal } from "@/components/dashboard/Modal";
import SubmitButton from "@/components/SubmitButton";
import { useOrderStore } from "@/store/useOrderStore";
import { useAuthStore } from "@/store/useAuthStore";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function OrdersPage() {
  const { user } = useAuthStore();
  const orders = useOrderStore((s) => s.orders);
  const cart = useOrderStore((s) => s.cart);
  const isLoading = useOrderStore((s) => s.isLoading);
  const error = useOrderStore((s) => s.error);
  const fetchMyOrders = useOrderStore((s) => s.fetchMyOrders);
  const createOrder = useOrderStore((s) => s.createOrder);
  const clearCart = useOrderStore((s) => s.clearCart);
  const clearError = useOrderStore((s) => s.clearError);

  useEffect(() => {
    if (user) void fetchMyOrders(user.id);
  }, [user, fetchMyOrders]);

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const myOrders = user ? orders.filter((o) => o.clientId === user.id) : [];
  const cartTotal = cart.reduce((sum, item) => sum + item.subtotal, 0);

  const handleCheckout = async () => {
    if (!user || cart.length === 0 || !deliveryAddress) return;

    const created = await createOrder({
      clientId: user.id,
      clientName: user.name,
      deliveryAddress,
    });

    if (created) {
      setDeliveryAddress("");
      setIsCheckoutOpen(false);
      alert("Pedido realizado exitosamente");
    }
  };

  const statusColors: Record<string, string> = {
    pending:
      "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400",
    processing:
      "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400",
    shipped:
      "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400",
    delivered:
      "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400",
    cancelled: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400",
  };

  const statusLabels: Record<string, string> = {
    pending: "Pendiente",
    processing: "Procesando",
    shipped: "Enviado",
    delivered: "Entregado",
    cancelled: "Cancelado",
  };

  return (
    <div className="space-y-8">
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-xl">
          <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
          <p className="text-sm text-red-800 dark:text-red-300 flex-1">{error}</p>
          <button onClick={clearError} className="text-sm font-semibold text-red-700 dark:text-red-400 hover:underline">
            Cerrar
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
            Mis Pedidos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {myOrders.length} pedido(s) realizado(s)
          </p>
        </div>

        {cart.length > 0 && (
          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
          >
            <ShoppingBag size={20} />
            <span>Finalizar Compra ({cart.length})</span>
          </button>
        )}
      </div>

      {/* Current Cart */}
      {cart.length > 0 && (
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/10 border-2 border-green-200 dark:border-green-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag
              size={24}
              className="text-green-700 dark:text-green-400"
            />
            <h3 className="text-xl font-bold text-green-900 dark:text-green-400 font-heading">
              Carrito Actual
            </h3>
          </div>

          <div className="space-y-2 mb-4">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between bg-white dark:bg-[#1a1a25] rounded-lg p-3"
              >
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {item.productName}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.quantity} x ${item.price.toLocaleString("es-CO")}
                  </p>
                </div>
                <p className="font-bold text-green-700 dark:text-green-400">
                  ${item.subtotal.toLocaleString("es-CO")}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t-2 border-green-200 dark:border-green-500/30">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              Total:
            </span>
            <span className="text-2xl font-bold text-green-700 dark:text-green-400">
              ${cartTotal.toLocaleString("es-CO")}
            </span>
          </div>
        </div>
      )}

      {/* Orders Table */}
      {myOrders.length === 0 ? (
        <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-12 text-center">
          <Package
            size={64}
            className="text-gray-300 dark:text-gray-600 mx-auto mb-4"
          />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No tienes pedidos
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Explora nuestro catálogo y realiza tu primera compra
          </p>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading mb-4">
            Historial de Pedidos
          </h2>
          <DataTable
            data={myOrders}
            keyExtractor={(item) => item.id}
            isLoading={isLoading}
            emptyMessage="No tienes pedidos todavia."
            columns={[
              {
                key: "id",
                label: "Pedido",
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
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                      {item.items.map((i) => i.productName).join(", ")}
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
                key: "status",
                label: "Estado",
                render: (item) => (
                  <span
                    className={`px-3 py-1 rounded-full font-semibold text-sm ${statusColors[item.status]}`}
                  >
                    {statusLabels[item.status]}
                  </span>
                ),
              },
              {
                key: "deliveryAddress",
                label: "Dirección",
                render: (item) => (
                  <div className="flex items-start gap-2">
                    <MapPin
                      size={16}
                      className="text-gray-400 mt-1 flex-shrink-0"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {item.deliveryAddress}
                    </span>
                  </div>
                ),
              },
              {
                key: "date",
                label: "Fecha",
                render: (item) => (
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {format(new Date(item.date), "PP", { locale: es })}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {format(new Date(item.date), "p", { locale: es })}
                    </p>
                  </div>
                ),
              },
            ]}
          />
        </div>
      )}

      {/* Checkout Modal */}
      <Modal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        title="Finalizar Compra"
      >
        <div className="space-y-6">
          <div className="bg-blue-50 dark:bg-blue-500/10 rounded-lg p-4 border border-blue-200 dark:border-blue-500/20">
            <h4 className="font-bold text-blue-900 dark:text-blue-400 mb-3">
              Resumen del Pedido
            </h4>
            <div className="space-y-2">
              {cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex justify-between text-sm"
                >
                  <span className="text-gray-700 dark:text-gray-300">
                    {item.productName} x{item.quantity}
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ${item.subtotal.toLocaleString("es-CO")}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-3 mt-3 border-t border-blue-200 dark:border-blue-500/20">
              <span className="font-bold text-gray-900 dark:text-white">
                Total:
              </span>
              <span className="text-xl font-bold text-blue-900 dark:text-blue-400">
                ${cartTotal.toLocaleString("es-CO")}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              <MapPin size={16} className="inline mr-1" />
              Dirección de Entrega
            </label>
            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 resize-none bg-white dark:bg-[#1a1a25] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Ingresa tu dirección completa..."
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="flex-1 px-6 py-3 border-2 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors font-semibold"
            >
              Cancelar
            </button>
            <SubmitButton
              onClick={handleCheckout}
              disabled={!deliveryAddress || cart.length === 0}
              variant="blue"
            >
              Confirmar Pedido
            </SubmitButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}
