"use client";

import { useState } from "react";
import { Plus, Trash2, Send, Package } from "lucide-react";
import FormInput from "@/components/FormInput";

interface CatalogProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
}

export default function ProviderCatalogPage() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
  });

  const handleAddProduct = () => {
    if (!formData.name || !formData.price || !formData.quantity) {
      alert("Por favor completa todos los campos requeridos");
      return;
    }

    const newProduct: CatalogProduct = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      category: formData.category,
    };

    setProducts([...products, newProduct]);
    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "",
      category: "",
    });
  };

  const handleRemoveProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleSendCatalog = () => {
    if (products.length === 0) {
      alert("Agrega al menos un producto al catálogo");
      return;
    }
    alert(
      `Catálogo con ${products.length} producto(s) enviado exitosamente a TOSTAO`,
    );
    setProducts([]);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
          Mi Catálogo de Productos
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Registra los productos que ofreces al sistema TOSTAO
        </p>
      </div>

      {/* Add Product Form */}
      <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white font-heading mb-6">
          Agregar Producto al Catálogo
        </h2>

        <div className="space-y-6">
          <FormInput
            label="Nombre del Producto"
            type="text"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Café Premium"
            required
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Descripción del Producto
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 resize-none bg-white dark:bg-[#0f1117] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Descripción detallada del producto..."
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
              label="Categoría"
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
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
          >
            <Plus size={20} />
            <span>Agregar al Catálogo</span>
          </button>
        </div>
      </div>

      {/* Products List */}
      {products.length > 0 && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
              Productos en el Catálogo ({products.length})
            </h2>

            <button
              onClick={handleSendCatalog}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
            >
              <Send size={20} />
              <span>Enviar Catálogo</span>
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
                      Descripción
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Precio
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Cantidad
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Categoría
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {products.map((product, index) => (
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
      {products.length === 0 && (
        <div className="bg-gray-50 dark:bg-[#1a1a25] border-2 border-dashed border-gray-300 dark:border-white/10 rounded-2xl p-12 text-center">
          <Plus
            size={64}
            className="text-gray-300 dark:text-gray-600 mx-auto mb-4"
          />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No hay productos en el catálogo
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Usa el formulario de arriba para agregar productos
          </p>
        </div>
      )}
    </div>
  );
}
