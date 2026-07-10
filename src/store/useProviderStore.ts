import { create } from "zustand";
import {
  providerApi,
  ApiError,
  type ProviderCatalogItem,
} from "@/lib/api";

export type { ProviderCatalogItem };

interface ProviderState {
  items: ProviderCatalogItem[];
  isLoading: boolean;
  error: string | null;
  fetchCatalog: () => Promise<void>;
  addItem: (data: Omit<ProviderCatalogItem, "id" | "submitted">) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  submitCatalog: () => Promise<{ submitted: number } | null>;
  clearError: () => void;
}

export const useProviderStore = create<ProviderState>((set) => ({
  items: [],
  isLoading: false,
  error: null,

  fetchCatalog: async () => {
    set({ isLoading: true, error: null });
    try {
      const items = await providerApi.getCatalog();
      set({ items, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar catalogo";
      set({ isLoading: false, error: message });
    }
  },

  addItem: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const created = await providerApi.addItem(data);
      set((state) => ({ items: [created, ...state.items], isLoading: false }));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al agregar item";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  removeItem: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await providerApi.removeItem(id);
      set((state) => ({
        items: state.items.filter((i) => i.id !== id),
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al eliminar item";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  submitCatalog: async () => {
    set({ isLoading: true, error: null });
    try {
      const result = await providerApi.submitCatalog();
      // Marcar todos los items como submitted
      set((state) => ({
        items: state.items.map((i) => ({ ...i, submitted: true })),
        isLoading: false,
      }));
      return result;
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Error al enviar catalogo";
      set({ isLoading: false, error: message });
      return null;
    }
  },

  clearError: () => set({ error: null }),
}));
