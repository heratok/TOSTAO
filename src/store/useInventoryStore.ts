import { create } from "zustand";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image?: string;
  minStock: number;
}

interface InventoryState {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;
  getLowStockProducts: () => Product[];
}

// Mock initial products
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Café Colombiano Premium",
    description: "Café 100% colombiano de alta calidad",
    price: 25000,
    stock: 150,
    category: "Bebidas",
    minStock: 50,
  },
  {
    id: "2",
    name: "Empanada de Carne",
    description: "Empanada tradicional con carne molida",
    price: 3500,
    stock: 200,
    category: "Comida",
    minStock: 100,
  },
  {
    id: "3",
    name: "Arepa con Queso",
    description: "Arepa tradicional con queso fresco",
    price: 4500,
    stock: 180,
    category: "Comida",
    minStock: 80,
  },
  {
    id: "4",
    name: "Jugo Natural Naranja",
    description: "Jugo de naranja recién exprimido",
    price: 6000,
    stock: 75,
    category: "Bebidas",
    minStock: 30,
  },
  {
    id: "5",
    name: "Pan de Yuca",
    description: "Pan de yuca tradicional",
    price: 2500,
    stock: 120,
    category: "Panadería",
    minStock: 60,
  },
  {
    id: "6",
    name: "Chocolate Caliente",
    description: "Chocolate con leche caliente",
    price: 5000,
    stock: 90,
    category: "Bebidas",
    minStock: 40,
  },
  {
    id: "7",
    name: "Buñuelo",
    description: "Buñuelo tradicional colombiano",
    price: 2000,
    stock: 45,
    category: "Panadería",
    minStock: 50,
  },
  {
    id: "8",
    name: "Almojábana",
    description: "Pan de queso tradicional",
    price: 3000,
    stock: 100,
    category: "Panadería",
    minStock: 50,
  },
  {
    id: "9",
    name: "Tinto",
    description: "Café negro tradicional",
    price: 2000,
    stock: 250,
    category: "Bebidas",
    minStock: 100,
  },
  {
    id: "10",
    name: "Pandebono",
    description: "Pan de bono tradicional",
    price: 2800,
    stock: 35,
    category: "Panadería",
    minStock: 40,
  },
];

export const useInventoryStore = create<InventoryState>((set, get) => ({
  products: INITIAL_PRODUCTS,

  addProduct: (product) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
    };
    set((state) => ({
      products: [...state.products, newProduct],
    }));
  },

  updateProduct: (id, updates) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updates } : p,
      ),
    }));
  },

  deleteProduct: (id) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },

  getProductById: (id) => {
    return get().products.find((p) => p.id === id);
  },

  getLowStockProducts: () => {
    return get().products.filter((p) => p.stock <= p.minStock);
  },
}));
