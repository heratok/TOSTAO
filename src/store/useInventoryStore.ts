import { create } from "zustand";
import { productsApi, ApiError, type Product } from "@/lib/api";

export type { Product };

interface InventoryState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, "id">) => Promise<void>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  getLowStockProducts: () => Product[];
  clearError: () => void;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  products: [],
  isLoading: false,
  error: null,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const products = await productsApi.list();
      set({ products, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar productos";
      set({ isLoading: false, error: message });
    }
  },

  addProduct: async (product) => {
    set({ isLoading: true, error: null });
    try {
      const created = await productsApi.create(product);
      set((state) => ({ products: [created, ...state.products], isLoading: false }));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al crear producto";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  updateProduct: async (id, updates) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await productsApi.update(id, updates);
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? updated : p)),
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al actualizar producto";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  deleteProduct: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await productsApi.delete(id);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al eliminar producto";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  getProductById: (id) => get().products.find((p) => p.id === id),

  getLowStockProducts: () => get().products.filter((p) => p.stock <= p.minStock),

  clearError: () => set({ error: null }),
}));
