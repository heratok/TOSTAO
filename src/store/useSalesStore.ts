import { create } from "zustand";
import { salesApi, ApiError, type Sale, type SaleItem, type PaymentMethod } from "@/lib/api";

export type { Sale, SaleItem, PaymentMethod };

interface SalesState {
  sales: Sale[];
  isLoading: boolean;
  error: string | null;
  fetchSales: () => Promise<void>;
  fetchMySales: (employeeId: string) => Promise<void>;
  addSale: (data: {
    employeeId: string;
    employeeName: string;
    items: SaleItem[];
    paymentMethod: PaymentMethod;
  }) => Promise<Sale | null>;
  getSalesByEmployee: (employeeId: string) => Sale[];
  getTodaySales: () => Sale[];
  getTodayTotal: () => number;
  clearError: () => void;
}

export const useSalesStore = create<SalesState>((set, get) => ({
  sales: [],
  isLoading: false,
  error: null,

  fetchSales: async () => {
    set({ isLoading: true, error: null });
    try {
      const sales = await salesApi.list();
      set({ sales, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar ventas";
      set({ isLoading: false, error: message });
    }
  },

  fetchMySales: async (employeeId) => {
    set({ isLoading: true, error: null });
    try {
      const sales = await salesApi.getByEmployee(employeeId);
      set({ sales, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar ventas";
      set({ isLoading: false, error: message });
    }
  },

  addSale: async ({ employeeId, employeeName, items, paymentMethod }) => {
    set({ isLoading: true, error: null });
    try {
      const sale = await salesApi.create({ employeeId, items, paymentMethod });
      void employeeName;
      set((state) => ({ sales: [sale, ...state.sales], isLoading: false }));
      return sale;
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al registrar la venta";
      set({ isLoading: false, error: message });
      return null;
    }
  },

  getSalesByEmployee: (employeeId) =>
    get().sales.filter((s) => s.employeeId === employeeId),

  getTodaySales: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return get().sales.filter((s) => {
      const d = new Date(s.date);
      d.setHours(0, 0, 0, 0);
      return d.getTime() === today.getTime();
    });
  },

  getTodayTotal: () => get().getTodaySales().reduce((sum, s) => sum + s.total, 0),

  clearError: () => set({ error: null }),
}));
