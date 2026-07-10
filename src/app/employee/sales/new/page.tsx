"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ShoppingCart, AlertCircle } from "lucide-react";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useSalesStore, type SaleItem, type PaymentMethod } from "@/store/useSalesStore";
import { useAuthStore } from "@/store/useAuthStore";
import SubmitButton from "@/components/SubmitButton";

export default function NewSalePage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const products = useInventoryStore((s) => s.products);
  const fetchProducts = useInventoryStore((s) => s.fetchProducts);
  const addSale = useSalesStore((s) => s.addSale);
  const error = useSalesStore((s) => s.error);
  const isLoading = useSalesStore((s) => s.isLoading);
  const clearError = useSalesStore((s) => s.clearError);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const [cart, setCart] = useState<SaleItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  const handleAddToCart = () => {
    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    if (quantity > product.stock) {
      alert("Cantidad no disponible en stock");
      return;
    }

    const existingItem = cart.find((item) => item.productId === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                subtotal: (item.quantity + quantity) * item.price,
              }
            : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          productId: product.id,
          productName: product.name,
          quantity,
          price: product.price,
          subtotal: quantity * product.price,
        },
      ]);
    }

    setSelectedProduct("");
    setQuantity(1);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.productId !== productId));
  };

  const handleConfirmSale = async () => {
    if (!user || cart.length === 0) return;

    const created = await addSale({
      employeeId: user.id,
      employeeName: user.name,
      items: cart,
      paymentMethod,
    });

    if (created) {
      setCart([]);
      alert("Venta registrada exitosamente");
      router.push("/employee");
      void fetchProducts(); // refrescar stock local
    }
  };

  const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const selectedProductData = products.find((p) => p.id === selectedProduct);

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

      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
          Registrar Nueva Venta
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Selecciona productos y confirma la transaccion
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-4">
              Agregar Productos
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Producto
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 bg-white dark:bg-[#1a1a25] font-medium text-gray-900 dark:text-white"
                >
                  <option value="">Seleccionar producto...</option>
                  {products
                    .filter((p) => p.stock > 0)
                    .map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} - $
                        {product.price.toLocaleString("es-CO")} (Stock:{" "}
                        {product.stock})
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Cantidad
                </label>
                <input
                  type="number"
                  min="1"
                  max={selectedProductData?.stock || 1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 bg-white dark:bg-[#1a1a25] text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedProduct}
              className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={20} />
              <span>Agregar al Carrito</span>
            </button>
          </div>

          {/* Cart Items */}
          {cart.length > 0 && (
            <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 dark:from-blue-800 dark:to-blue-900 px-6 py-4">
                <h3 className="text-xl font-bold text-white font-heading">
                  Productos en el Carrito
                </h3>
              </div>

              <div className="divide-y divide-gray-200 dark:divide-white/10">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {item.productName}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.quantity} x ${item.price.toLocaleString("es-CO")}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold text-green-700 dark:text-green-400">
                        ${item.subtotal.toLocaleString("es-CO")}
                      </p>
                      <button
                        onClick={() => handleRemoveFromCart(item.productId)}
                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sale Summary */}
        <div>
          <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-6">
              Resumen de Venta
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-white/10">
                <span className="text-gray-600 dark:text-gray-400">
                  Productos:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {cart.length}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-white/10">
                <span className="text-gray-600 dark:text-gray-400">
                  Subtotal:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ${total.toLocaleString("es-CO")}
                </span>
              </div>

              <div className="flex items-center justify-between py-4 bg-blue-50 dark:bg-blue-500/10 rounded-lg px-4">
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  Total:
                </span>
                <span className="text-2xl font-bold text-blue-900 dark:text-blue-400">
                  ${total.toLocaleString("es-CO")}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Método de Pago
              </label>
              <select
                value={paymentMethod}
                onChange={(e) =>
                  setPaymentMethod(e.target.value as typeof paymentMethod)
                }
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 bg-white dark:bg-[#1a1a25] font-medium text-gray-900 dark:text-white"
              >
                <option value="cash">Efectivo</option>
                <option value="card">Tarjeta</option>
                <option value="transfer">Transferencia</option>
              </select>
            </div>

            <SubmitButton
              onClick={handleConfirmSale}
              disabled={cart.length === 0}
              variant="blue"
            >
              <ShoppingCart size={20} />
              <span>Confirmar Venta</span>
            </SubmitButton>
          </div>
        </div>
      </div>
    </div>
  );
}
