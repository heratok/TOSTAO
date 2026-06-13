import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'employee' | 'client' | 'provider';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

// Mock users database
const MOCK_USERS: User[] = [
  { id: '1', email: 'admin@tostao.com', name: 'Carlos Admin', role: 'admin' },
  { id: '2', email: 'empleado@tostao.com', name: 'María Empleado', role: 'employee' },
  { id: '3', email: 'cliente@tostao.com', name: 'Juan Cliente', role: 'client' },
  { id: '4', email: 'proveedor@tostao.com', name: 'Ana Proveedor', role: 'provider' },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string, role: UserRole) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Find user by email and role
        const user = MOCK_USERS.find(
          u => u.email === email && u.role === role
        );
        
        if (user) {
          set({ user, isAuthenticated: true });
          return true;
        }
        
        return false;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'tostao-auth-storage',
    }
  )
);
