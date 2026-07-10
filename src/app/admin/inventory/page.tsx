"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { Plus, Trash2, Edit, Package, AlertCircle } from "lucide-react";
import { DataTable } from "@/components/dashboard/DataTable";
import { Modal } from "@/components/dashboard/Modal";
import FormInput from "@/components/FormInput";
import SubmitButton from "@/components/SubmitButton";
import { useInventoryStore, Product } from "@/store/useInventoryStore";

export default function InventoryPage() {
  const products = useInventoryStore((s) => s.products);
  const isLoading = useInventoryStore((s) => s.isLoading);
  const error = useInventoryStore((s) => s.error);
  const fetchProducts = useInventoryStore((s) => s.fetchProducts);
  const addProduct = useInventoryStore((s) => s.addProduct);
  const updateProduct = useInventoryStore((s) => s.updateProduct);
  const deleteProduct = useInventoryStore((s) => s.deleteProduct);
  const clearError = useInventoryStore((s) => s.clearError);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    minStock: "",
  });

  const handleOpenModal = useCallback((product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        minStock: product.minStock.toString(),
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        minStock: "",
      });
    }
    setIsModalOpen(true);
  }, []);

  const handleSubmit = useCallback(async () => {
    const productData = {
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      stock: Number(formData.stock),
      category: formData.category,
      minStock: Number(formData.minStock),
    };

    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
      } else {
        await addProduct(productData);
      }
      setIsModalOpen(false);
    } catch {
      // el error queda en el store
    }
  }, [editingProduct, formData, addProduct, updateProduct]);

  const handleDelete = useCallback(
    async (id: string) => {
      if (confirm("¿Esta seguro de eliminar este producto?")) {
        try {
          await deleteProduct(id);
        } catch {
          // error en el store
        }
      }
    },
    [deleteProduct],
  );

  // Memoize columns definition
  const columns = useMemo(
    () => [
      {
        key: "name",
        label: "Producto",
        render: (item: Product) => (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/20 rounded-lg flex items-center justify-center">
              <Package size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {item.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {item.category}
              </p>
            </div>
          </div>
        ),
      },
      {
        key: "description",
        label: "Descripción",
        render: (item: Product) => (
          <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {item.description}
          </span>
        ),
      },
      {
        key: "price",
        label: "Precio",
        render: (item: Product) => (
          <span className="font-semibold text-green-700 dark:text-green-400">
            ${item.price.toLocaleString("es-CO")}
          </span>
        ),
      },
      {
        key: "stock",
        label: "Stock",
        render: (item: Product) => {
          const isLowStock = item.stock <= item.minStock;
          return (
            <div>
              <span
                className={`px-3 py-1 rounded-full font-semibold text-sm ${
                  isLowStock
                    ? "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400"
                    : "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400"
                }`}
              >
                {item.stock} un.
              </span>
              {isLowStock && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                  Min: {item.minStock}
                </p>
              )}
            </div>
          );
        },
      },
      {
        key: "actions",
        label: "Acciones",
        sortable: false,
        render: (item: Product) => (
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleOpenModal(item)}
              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors"
              title="Editar"
            >
              <Edit size={18} />
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
              title="Eliminar"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ),
      },
    ],
    [handleOpenModal, handleDelete],
  );

  // Handle input changes with functional updates
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    [],
  );

  const isFormValid = useMemo(
    () => formData.name && formData.price && formData.stock,
    [formData.name, formData.price, formData.stock],
  );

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
            Inventario de Productos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gestionar productos del sistema
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
        >
          <Plus size={20} />
          <span>Agregar Producto</span>
        </button>
      </div>

      <DataTable
        data={products}
        keyExtractor={(item) => item.id}
        columns={columns}
        isLoading={isLoading}
        emptyMessage="No hay productos. Crea el primero con el boton superior."
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? "Editar Producto" : "Agregar Producto"}
      >
        <div className="space-y-6">
          <FormInput
            label="Nombre del Producto"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Café Colombiano"
            required
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Descripción
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 resize-none bg-white dark:bg-[#1a1a25] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Descripción del producto"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Precio"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="25000"
              required
            />

            <FormInput
              label="Categoría"
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              placeholder="Bebidas"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Stock Actual"
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              placeholder="100"
              required
            />

            <FormInput
              label="Stock Mínimo"
              type="number"
              name="minStock"
              value={formData.minStock}
              onChange={handleInputChange}
              placeholder="50"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-6 py-3 border-2 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors font-semibold"
            >
              Cancelar
            </button>
            <SubmitButton
              onClick={handleSubmit}
              disabled={!isFormValid}
              variant="blue"
            >
              {editingProduct ? "Actualizar" : "Agregar"}
            </SubmitButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}
