import { create } from "zustand";
import { ordersApi, ApiError, type Order, type OrderItem, type OrderStatus } from "@/lib/api";

export type { Order, OrderItem, OrderStatus };

interface OrderState {
  orders: Order[];
  cart: OrderItem[];
  isLoading: boolean;
  error: string | null;
  fetchMyOrders: (clientId: string) => Promise<void>;
  fetchAllOrders: () => Promise<void>;
  fetchPending: () => Promise<void>;
  addToCart: (item: OrderItem) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  createOrder: (data: { clientId: string; clientName: string; deliveryAddress: string }) => Promise<Order | null>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  getOrdersByClient: (clientId: string) => Order[];
  getPendingOrders: () => Order[];
  clearError: () => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  cart: [],
  isLoading: false,
  error: null,

  fetchMyOrders: async (clientId) => {
    set({ isLoading: true, error: null });
    try {
      const orders = await ordersApi.getByClient(clientId);
      set({ orders, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar pedidos";
      set({ isLoading: false, error: message });
    }
  },

  fetchAllOrders: async () => {
    set({ isLoading: true, error: null });
    try {
      const orders = await ordersApi.list();
      set({ orders, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar pedidos";
      set({ isLoading: false, error: message });
    }
  },

  fetchPending: async () => {
    set({ isLoading: true, error: null });
    try {
      const orders = await ordersApi.getPending();
      set({ orders, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar pedidos pendientes";
      set({ isLoading: false, error: message });
    }
  },

  addToCart: (item) => {
    set((state) => {
      const existing = state.cart.find((i) => i.productId === item.productId);
      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.productId === item.productId
              ? {
                  ...i,
                  quantity: i.quantity + item.quantity,
                  subtotal: (i.quantity + item.quantity) * i.price,
                }
              : i,
          ),
        };
      }
      return { cart: [...state.cart, item] };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({ cart: state.cart.filter((i) => i.productId !== productId) }));
  },

  clearCart: () => set({ cart: [] }),

  createOrder: async ({ clientId, clientName, deliveryAddress }) => {
    const { cart } = get();
    if (cart.length === 0) return null;
    set({ isLoading: true, error: null });
    try {
      const total = cart.reduce((sum, i) => sum + i.subtotal, 0);
      const created = await ordersApi.create({
        clientId,
        deliveryAddress,
        items: cart,
      });
      // El backend ya descuenta el stock; recargar productos si estan cacheados
      void total;
      void clientName;
      set((state) => ({ orders: [created, ...state.orders], cart: [], isLoading: false }));
      return created;
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Error al crear el pedido";
      set({ isLoading: false, error: message });
      return null;
    }
  },

  updateOrderStatus: async (orderId, status) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await ordersApi.updateStatus(orderId, status);
      set((state) => ({
        orders: state.orders.map((o) => (o.id === orderId ? updated : o)),
        isLoading: false,
      }));
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Error al actualizar el estado";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  getOrdersByClient: (clientId) => get().orders.filter((o) => o.clientId === clientId),

  getPendingOrders: () => get().orders.filter((o) => o.status === "pending"),

  clearError: () => set({ error: null }),
}));
