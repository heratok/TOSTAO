"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, Filter, Search } from "lucide-react";
import { ProductCard } from "@/components/dashboard/ProductCard";
import { useInventoryStore } from "@/store/useInventoryStore";
import { useOrderStore } from "@/store/useOrderStore";

export default function CatalogPage() {
  const products = useInventoryStore((s) => s.products);
  const fetchProducts = useInventoryStore((s) => s.fetchProducts);
  const isLoading = useInventoryStore((s) => s.isLoading);
  const { addToCart, cart } = useOrderStore();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products
    .filter((p) => p.stock > 0)
    .filter(
      (p) => selectedCategory === "all" || p.category === selectedCategory,
    )
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    addToCart({
      productId: product.id,
      productName: product.name,
      quantity: 1,
      price: product.price,
      subtotal: product.price,
    });

    alert(`${product.name} agregado al carrito`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
            Catálogo de Productos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {filteredProducts.length} productos disponibles
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-500/20 text-blue-900 dark:text-blue-400 rounded-lg">
          <ShoppingCart size={20} />
          <span className="font-semibold">{cart.length} en carrito</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-6">
        <div className="flex items-center gap-4 mb-4">
          <Filter size={20} className="text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white font-heading">
            Filtros
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Buscar
            </label>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 bg-white dark:bg-[#0f1117] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Categoría
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 bg-white dark:bg-[#0f1117] font-medium text-gray-900 dark:text-white"
            >
              <option value="all">Todas las categorías</option>
              {categories
                .filter((c) => c !== "all")
                .map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 p-12 text-center">
          <ShoppingCart
            size={64}
            className="text-gray-300 dark:text-gray-600 mx-auto mb-4"
          />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No hay productos disponibles
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Intenta con otros filtros
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => handleAddToCart(product.id)}
              showStock={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}
