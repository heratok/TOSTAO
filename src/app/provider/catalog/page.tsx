"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Send, Package, AlertCircle } from "lucide-react";
import FormInput from "@/components/FormInput";
import { useProviderStore } from "@/store/useProviderStore";

export default function ProviderCatalogPage() {
  const items = useProviderStore((s) => s.items);
  const isLoading = useProviderStore((s) => s.isLoading);
  const error = useProviderStore((s) => s.error);
  const fetchCatalog = useProviderStore((s) => s.fetchCatalog);
  const addItem = useProviderStore((s) => s.addItem);
  const removeItem = useProviderStore((s) => s.removeItem);
  const submitCatalog = useProviderStore((s) => s.submitCatalog);
  const clearError = useProviderStore((s) => s.clearError);

  useEffect(() => {
    void fetchCatalog();
  }, [fetchCatalog]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
  });

  const handleAddProduct = async () => {
    if (!formData.name || !formData.price || !formData.quantity) {
      alert("Por favor completa todos los campos requeridos");
      return;
    }

    try {
      await addItem({
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        category: formData.category,
      });
      setFormData({ name: "", description: "", price: "", quantity: "", category: "" });
    } catch {
      // error en el store
    }
  };

  const handleRemoveProduct = async (id: string) => {
    try {
      await removeItem(id);
    } catch {
      // error en el store
    }
  };

  const handleSendCatalog = async () => {
    if (items.length === 0) {
      alert("Agrega al menos un producto al catalogo");
      return;
    }
    const result = await submitCatalog();
    if (result) {
      alert(`Catalogo con ${result.submitted} producto(s) enviado a TOSTAO`);
    }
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

      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
          Mi Catalogo de Productos
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Registra los productos que ofreces al sistema TOSTAO
        </p>
      </div>

      {/* Add Product Form */}
      <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-6">
          Agregar Producto al Catalogo
        </h2>

        <div className="space-y-6">
          <FormInput
            label="Nombre del Producto"
            type="text"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Cafe Premium"
            required
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Descripcion del Producto
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 resize-none bg-white dark:bg-[#0f1117] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Descripcion detallada del producto..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormInput
              label="Precio Unitario"
              type="number"
              name="price"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              placeholder="25000"
              required
            />

            <FormInput
              label="Cantidad Disponible"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              placeholder="100"
              required
            />

            <FormInput
              label="Categoria"
              type="text"
              name="category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              placeholder="Bebidas"
              required
            />
          </div>

          <button
            onClick={handleAddProduct}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold disabled:opacity-50"
          >
            <Plus size={20} />
            <span>Agregar al Catalogo</span>
          </button>
        </div>
      </div>

      {/* Products List */}
      {items.length > 0 && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
              Productos en el Catalogo ({items.length})
            </h2>

            <button
              onClick={handleSendCatalog}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold disabled:opacity-50"
            >
              <Send size={20} />
              <span>Enviar Catalogo</span>
            </button>
          </div>

          <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-900 to-blue-800 dark:from-blue-800 dark:to-blue-900 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Producto
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Descripcion
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Precio
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Cantidad
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Categoria
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {items.map((product, index) => (
                    <tr
                      key={product.id}
                      className={`hover:bg-blue-50 dark:hover:bg-blue-500/5 transition-colors ${
                        index % 2 === 0
                          ? "bg-white dark:bg-[#1a1a25]"
                          : "bg-gray-50 dark:bg-[#161922]"
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/20 rounded-lg flex items-center justify-center">
                            <Package
                              size={16}
                              className="text-blue-600 dark:text-blue-400"
                            />
                          </div>
                          {product.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {product.description || "-"}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-700 dark:text-green-400">
                        ${product.price.toLocaleString("es-CO")}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {product.quantity} un.
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {product.category || "-"}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleRemoveProduct(product.id)}
                          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {items.length === 0 && !isLoading && (
        <div className="bg-gray-50 dark:bg-[#1a1a25] border-2 border-dashed border-gray-300 dark:border-white/10 rounded-2xl p-12 text-center">
          <Plus
            size={64}
            className="text-gray-300 dark:text-gray-600 mx-auto mb-4"
          />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No hay productos en el catalogo
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Usa el formulario de arriba para agregar productos
          </p>
        </div>
      )}
    </div>
  );
}
