import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null, // Start logged out for now
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  updateUser: (data) => set((state) => ({ user: state.user ? { ...state.user, ...data } : null })),
}));

interface AppState {
  savedAdverts: string[];
  toggleSavedAdvert: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  savedAdverts: [],
  toggleSavedAdvert: (id) =>
    set((state) => ({
      savedAdverts: state.savedAdverts.includes(id)
        ? state.savedAdverts.filter((aId) => aId !== id)
        : [...state.savedAdverts, id],
    })),
}));
