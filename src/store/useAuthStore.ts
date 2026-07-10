import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi, getToken, setToken, type User, type UserRole } from "@/lib/api";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: { fullName: string; email: string; password: string }) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export type { User, UserRole };

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const result = await authApi.login({ email, password });
          setToken(result.token);
          set({
            user: result.user,
            token: result.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return true;
        } catch (err) {
          const message = err instanceof Error ? err.message : "Error al iniciar sesion";
          set({ isLoading: false, error: message, isAuthenticated: false });
          return false;
        }
      },

      register: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const result = await authApi.register(data);
          setToken(result.token);
          set({
            user: result.user,
            token: result.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return true;
        } catch (err) {
          const message = err instanceof Error ? err.message : "Error al registrarse";
          set({ isLoading: false, error: message });
          return false;
        }
      },

      logout: async () => {
        try {
          if (get().token) {
            await authApi.logout();
          }
        } catch {
          // Ignorar errores de logout; el cliente descarta el token de todos modos
        } finally {
          setToken(null);
          set({ user: null, token: null, isAuthenticated: false, error: null });
        }
      },

      // Rehidratar sesion al cargar: si hay token persistido, validar contra /me
      checkAuth: async () => {
        const token = getToken();
        if (!token) {
          set({ isAuthenticated: false, user: null, token: null });
          return;
        }
        set({ token, isLoading: true });
        try {
          const user = await authApi.me();
          set({ user, isAuthenticated: true, isLoading: false });
        } catch {
          setToken(null);
          set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "tostao-auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
