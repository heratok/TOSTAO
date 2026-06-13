import { create } from 'zustand';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: Date;
  deliveryAddress: string;
}

interface OrderState {
  orders: Order[];
  cart: OrderItem[];
  addToCart: (item: OrderItem) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  createOrder: (order: Omit<Order, 'id' | 'date'>) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrdersByClient: (clientId: string) => Order[];
  getPendingOrders: () => Order[];
}

// Mock initial orders
const INITIAL_ORDERS: Order[] = [
  {
    id: '1',
    clientId: '3',
    clientName: 'Juan Cliente',
    items: [
      { productId: '1', productName: 'Café Colombiano Premium', quantity: 3, price: 25000, subtotal: 75000 },
      { productId: '5', productName: 'Pan de Yuca', quantity: 10, price: 2500, subtotal: 25000 },
    ],
    total: 100000,
    status: 'delivered',
    date: new Date(2026, 1, 5, 10, 0),
    deliveryAddress: 'Calle 45 #12-34, Bogotá',
  },
  {
    id: '2',
    clientId: '3',
    clientName: 'Juan Cliente',
    items: [
      { productId: '2', productName: 'Empanada de Carne', quantity: 20, price: 3500, subtotal: 70000 },
    ],
    total: 70000,
    status: 'processing',
    date: new Date(2026, 1, 7, 14, 30),
    deliveryAddress: 'Calle 45 #12-34, Bogotá',
  },
  {
    id: '3',
    clientId: '3',
    clientName: 'Juan Cliente',
    items: [
      { productId: '4', productName: 'Jugo Natural Naranja', quantity: 5, price: 6000, subtotal: 30000 },
      { productId: '6', productName: 'Chocolate Caliente', quantity: 5, price: 5000, subtotal: 25000 },
    ],
    total: 55000,
    status: 'pending',
    date: new Date(2026, 1, 8, 9, 0),
    deliveryAddress: 'Calle 45 #12-34, Bogotá',
  },
  {
    id: '4',
    clientId: '5',
    clientName: 'Laura Martínez',
    items: [
      { productId: '7', productName: 'Buñuelo', quantity: 15, price: 2000, subtotal: 30000 },
      { productId: '8', productName: 'Almojábana', quantity: 12, price: 3000, subtotal: 36000 },
    ],
    total: 66000,
    status: 'shipped',
    date: new Date(2026, 1, 6, 11, 20),
    deliveryAddress: 'Carrera 7 #85-12, Bogotá',
  },
  {
    id: '5',
    clientId: '6',
    clientName: 'Pedro González',
    items: [
      { productId: '9', productName: 'Tinto', quantity: 30, price: 2000, subtotal: 60000 },
    ],
    total: 60000,
    status: 'pending',
    date: new Date(2026, 1, 8, 8, 15),
    deliveryAddress: 'Avenida 68 #45-20, Bogotá',
  },
];

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: INITIAL_ORDERS,
  cart: [],
  
  addToCart: (item) => {
    set(state => {
      const existingItem = state.cart.find(i => i.productId === item.productId);
      
      if (existingItem) {
        return {
          cart: state.cart.map(i =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + item.quantity, subtotal: (i.quantity + item.quantity) * i.price }
              : i
          ),
        };
      }
      
      return { cart: [...state.cart, item] };
    });
  },
  
  removeFromCart: (productId) => {
    set(state => ({
      cart: state.cart.filter(i => i.productId !== productId),
    }));
  },
  
  clearCart: () => {
    set({ cart: [] });
  },
  
  createOrder: (order) => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      date: new Date(),
    };
    set(state => ({ orders: [newOrder, ...state.orders] }));
  },
  
  updateOrderStatus: (orderId, status) => {
    set(state => ({
      orders: state.orders.map(o =>
        o.id === orderId ? { ...o, status } : o
      ),
    }));
  },
  
  getOrdersByClient: (clientId) => {
    return get().orders.filter(o => o.clientId === clientId);
  },
  
  getPendingOrders: () => {
    return get().orders.filter(o => o.status === 'pending');
  },
}));
