import { create } from 'zustand';

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  employeeId: string;
  employeeName: string;
  items: SaleItem[];
  total: number;
  date: Date;
  paymentMethod: 'cash' | 'card' | 'transfer';
}

interface SalesState {
  sales: Sale[];
  addSale: (sale: Omit<Sale, 'id' | 'date'>) => void;
  getSalesByEmployee: (employeeId: string) => Sale[];
  getTodaySales: () => Sale[];
  getTodayTotal: () => number;
}

// Mock initial sales
const INITIAL_SALES: Sale[] = [
  {
    id: '1',
    employeeId: '2',
    employeeName: 'María Empleado',
    items: [
      { productId: '1', productName: 'Café Colombiano Premium', quantity: 2, price: 25000, subtotal: 50000 },
      { productId: '9', productName: 'Tinto', quantity: 3, price: 2000, subtotal: 6000 },
    ],
    total: 56000,
    date: new Date(2026, 1, 8, 9, 30),
    paymentMethod: 'cash',
  },
  {
    id: '2',
    employeeId: '2',
    employeeName: 'María Empleado',
    items: [
      { productId: '2', productName: 'Empanada de Carne', quantity: 5, price: 3500, subtotal: 17500 },
      { productId: '4', productName: 'Jugo Natural Naranja', quantity: 2, price: 6000, subtotal: 12000 },
    ],
    total: 29500,
    date: new Date(2026, 1, 8, 10, 15),
    paymentMethod: 'card',
  },
  {
    id: '3',
    employeeId: '2',
    employeeName: 'María Empleado',
    items: [
      { productId: '3', productName: 'Arepa con Queso', quantity: 4, price: 4500, subtotal: 18000 },
    ],
    total: 18000,
    date: new Date(2026, 1, 8, 11, 45),
    paymentMethod: 'cash',
  },
  {
    id: '4',
    employeeId: '2',
    employeeName: 'María Empleado',
    items: [
      { productId: '7', productName: 'Buñuelo', quantity: 10, price: 2000, subtotal: 20000 },
      { productId: '6', productName: 'Chocolate Caliente', quantity: 3, price: 5000, subtotal: 15000 },
    ],
    total: 35000,
    date: new Date(2026, 1, 7, 14, 20),
    paymentMethod: 'transfer',
  },
  {
    id: '5',
    employeeId: '2',
    employeeName: 'María Empleado',
    items: [
      { productId: '8', productName: 'Almojábana', quantity: 6, price: 3000, subtotal: 18000 },
      { productId: '9', productName: 'Tinto', quantity: 4, price: 2000, subtotal: 8000 },
    ],
    total: 26000,
    date: new Date(2026, 1, 6, 16, 30),
    paymentMethod: 'card',
  },
];

export const useSalesStore = create<SalesState>((set, get) => ({
  sales: INITIAL_SALES,
  
  addSale: (sale) => {
    const newSale: Sale = {
      ...sale,
      id: Date.now().toString(),
      date: new Date(),
    };
    set(state => ({ sales: [newSale, ...state.sales] }));
  },
  
  getSalesByEmployee: (employeeId) => {
    return get().sales.filter(s => s.employeeId === employeeId);
  },
  
  getTodaySales: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return get().sales.filter(s => {
      const saleDate = new Date(s.date);
      saleDate.setHours(0, 0, 0, 0);
      return saleDate.getTime() === today.getTime();
    });
  },
  
  getTodayTotal: () => {
    const todaySales = get().getTodaySales();
    return todaySales.reduce((sum, sale) => sum + sale.total, 0);
  },
}));
