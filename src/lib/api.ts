/**
 * Cliente HTTP para el backend de michepos-backend.
 * Maneja JWT automaticamente y expone una API tipada por recurso.
 *
 * Base URL configurable via NEXT_PUBLIC_API_URL.
 * Default: http://localhost:3001/api
 */

const API_URL =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL) ||
  "http://localhost:3001/api";

const TOKEN_KEY = "tostao-auth-token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string; details?: unknown };
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  auth?: boolean;
}

function buildUrl(path: string, query?: RequestOptions["query"]): string {
  const base = `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
  if (!query) return base;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null) continue;
    params.append(k, String(v));
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export async function apiRequest<T = unknown>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, query, auth = true } = options;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(buildUrl(path, query), {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // 204 No Content
  if (res.status === 204) {
    return undefined as T;
  }

  const json: ApiResponse<T> = await res.json().catch(() => ({} as ApiResponse<T>));

  if (!res.ok || !json.success) {
    const code = json.error?.code || "API_ERROR";
    const message = json.error?.message || `HTTP ${res.status}`;
    throw new ApiError(res.status, code, message, json.error?.details);
  }

  return json.data as T;
}

// =====================================================================
// Tipos (espejo de los tipos del backend)
// =====================================================================

export type UserRole = "admin" | "employee" | "client" | "provider";
export type UserStatus = "active" | "inactive";
export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";
export type PaymentMethod = "cash" | "card" | "transfer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status?: UserStatus;
  createdAt?: string;
}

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

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
  deliveryAddress: string;
}

export interface Sale {
  id: string;
  employeeId: string;
  employeeName: string;
  items: SaleItem[];
  total: number;
  date: string;
  paymentMethod: PaymentMethod;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface ProviderCatalogItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  submitted?: boolean;
}

export interface AuthResult {
  token: string;
  user: User;
}

// =====================================================================
// API por recurso
// =====================================================================

export const authApi = {
  register: (data: { fullName: string; email: string; password: string }) =>
    apiRequest<AuthResult>("/auth/register", { method: "POST", body: data, auth: false }),
  login: (data: { email: string; password: string }) =>
    apiRequest<AuthResult>("/auth/login", { method: "POST", body: data, auth: false }),
  me: () => apiRequest<User>("/auth/me"),
  logout: () => apiRequest<void>("/auth/logout", { method: "POST" }),
};

export const productsApi = {
  list: (query?: { category?: string; search?: string; inStock?: boolean }) =>
    apiRequest<Product[]>("/products", { query }),
  getById: (id: string) => apiRequest<Product>(`/products/${id}`),
  getLowStock: () => apiRequest<Product[]>("/products/low-stock"),
  create: (data: Omit<Product, "id">) =>
    apiRequest<Product>("/products", { method: "POST", body: data }),
  update: (id: string, data: Partial<Omit<Product, "id">>) =>
    apiRequest<Product>(`/products/${id}`, { method: "PUT", body: data }),
  adjustStock: (id: string, delta: number) =>
    apiRequest<Product>(`/products/${id}/stock`, { method: "PATCH", body: { delta } }),
  delete: (id: string) => apiRequest<void>(`/products/${id}`, { method: "DELETE" }),
};

export const salesApi = {
  list: () => apiRequest<Sale[]>("/sales"),
  getById: (id: string) => apiRequest<Sale>(`/sales/${id}`),
  getByEmployee: (employeeId: string) =>
    apiRequest<Sale[]>(`/sales/employee/${employeeId}`),
  getToday: () => apiRequest<Sale[]>("/sales/today"),
  getTodayTotal: () => apiRequest<{ total: number }>("/sales/today/total"),
  getReportByDate: () => apiRequest<Array<{ date: string; total: number; count: number }>>(
    "/sales/reports/by-date",
  ),
  getReportByPaymentMethod: () =>
    apiRequest<Array<{ method: string; total: number }>>(
      "/sales/reports/by-payment-method",
    ),
  create: (data: {
    employeeId: string;
    paymentMethod: PaymentMethod;
    items: OrderItem[];
  }) => apiRequest<Sale>("/sales", { method: "POST", body: data }),
};

export const ordersApi = {
  list: () => apiRequest<Order[]>("/orders"),
  getById: (id: string) => apiRequest<Order>(`/orders/${id}`),
  getByClient: (clientId: string) => apiRequest<Order[]>(`/orders/client/${clientId}`),
  getPending: () => apiRequest<Order[]>("/orders/pending"),
  create: (data: {
    clientId: string;
    deliveryAddress: string;
    items: OrderItem[];
  }) => apiRequest<Order>("/orders", { method: "POST", body: data }),
  updateStatus: (id: string, status: OrderStatus) =>
    apiRequest<Order>(`/orders/${id}/status`, { method: "PATCH", body: { status } }),
};

export const usersApi = {
  list: () => apiRequest<User[]>("/users"),
  getById: (id: string) => apiRequest<User>(`/users/${id}`),
  create: (data: { name: string; email: string; role: UserRole; status?: UserStatus }) =>
    apiRequest<User>("/users", { method: "POST", body: data }),
  update: (id: string, data: Partial<{ name: string; email: string; role: UserRole; status: UserStatus }>) =>
    apiRequest<User>(`/users/${id}`, { method: "PUT", body: data }),
  updateStatus: (id: string, status: UserStatus) =>
    apiRequest<User>(`/users/${id}/status`, { method: "PATCH", body: { status } }),
  delete: (id: string) => apiRequest<void>(`/users/${id}`, { method: "DELETE" }),
};

export const providerApi = {
  getCatalog: () => apiRequest<ProviderCatalogItem[]>("/provider/catalog"),
  addItem: (data: Omit<ProviderCatalogItem, "id" | "submitted">) =>
    apiRequest<ProviderCatalogItem>("/provider/catalog/items", {
      method: "POST",
      body: data,
    }),
  removeItem: (id: string) =>
    apiRequest<void>(`/provider/catalog/items/${id}`, { method: "DELETE" }),
  submitCatalog: () =>
    apiRequest<{ submitted: number }>("/provider/catalog/submit", { method: "POST" }),
};
