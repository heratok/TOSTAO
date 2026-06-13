"use client";

import { memo } from "react";
import { ShoppingCart, Package } from "lucide-react";
import { Product } from "@/store/useInventoryStore";

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
  showStock?: boolean;
}

export const ProductCard = memo(
  ({ product, onAddToCart, showStock = true }: ProductCardProps) => {
    const isLowStock = product.stock <= product.minStock;

    return (
      <div className="bg-white dark:bg-[#1a1a25] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-white/10 overflow-hidden hover:shadow-xl dark:hover:shadow-lg dark:hover:shadow-white/5 transition-all duration-200 hover:scale-105">
        <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/20 flex items-center justify-center">
          <Package
            size={80}
            className="text-blue-600 dark:text-blue-400 opacity-50"
          />
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white font-heading line-clamp-2">
              {product.name}
            </h3>
            {showStock && (
              <span
                className={`
                  px-2 py-1 rounded-lg text-xs font-semibold
                  ${
                    isLowStock
                      ? "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400"
                      : "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400"
                  }
                `}
              >
                {product.stock} un.
              </span>
            )}
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-400 font-heading">
                ${product.price.toLocaleString("es-CO")}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {product.category}
              </p>
            </div>

            {onAddToCart && (
              <button
                onClick={onAddToCart}
                disabled={product.stock === 0}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg font-semibold
                  transition-all duration-200
                  ${
                    product.stock === 0
                      ? "bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg hover:scale-105"
                  }
                `}
              >
                <ShoppingCart size={18} />
                <span>Agregar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  },
);

ProductCard.displayName = "ProductCard";
