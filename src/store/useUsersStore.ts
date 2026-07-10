import { create } from "zustand";
import { usersApi, ApiError, type User, type UserRole, type UserStatus } from "@/lib/api";

export type { User, UserRole, UserStatus };

interface UsersState {
  users: User[];
  isLoading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  createUser: (data: { name: string; email: string; role: UserRole }) => Promise<User | null>;
  deleteUser: (id: string) => Promise<void>;
  updateStatus: (id: string, status: UserStatus) => Promise<void>;
  clearError: () => void;
}

export const useUsersStore = create<UsersState>((set) => ({
  users: [],
  isLoading: false,
  error: null,

  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const users = await usersApi.list();
      set({ users, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al cargar usuarios";
      set({ isLoading: false, error: message });
    }
  },

  createUser: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const created = await usersApi.create({ ...data, status: "active" });
      set((state) => ({ users: [created, ...state.users], isLoading: false }));
      return created;
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al crear usuario";
      set({ isLoading: false, error: message });
      return null;
    }
  },

  deleteUser: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await usersApi.delete(id);
      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Error al eliminar usuario";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  updateStatus: async (id, status) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await usersApi.updateStatus(id, status);
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? updated : u)),
        isLoading: false,
      }));
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Error al cambiar estado";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));
