import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveAuthToken, getAuthToken, deleteAuthToken } from '../services/secureStorage';

interface UserState {
  users: string[];
  currentUser: string | null;
  token: string | null;
  darkTheme: boolean;
  rememberMe: boolean;
  addUser: (name: string) => Promise<void>;
  loadToken: () => Promise<void>;
  logoutUser: () => Promise<void>;
  toggleTheme: () => void;
  setRememberMe: (value: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,
      token: null,
      darkTheme: true,
      rememberMe: true,

      addUser: async (name: string) => {
        const trimmed = name.trim();
        const updated = [trimmed, ...get().users.filter((u) => u !== trimmed)].slice(0, 5);
        const generatedToken = `jwt_mock_token_${Date.now()}`;

        // Конфіденційний токен зберігаємо виключно у зашифрований SecureStore
        await saveAuthToken(generatedToken);
        set({ users: updated, currentUser: trimmed, token: generatedToken });
      },

      loadToken: async () => {
        const savedToken = await getAuthToken();
        set({ token: savedToken });
      },

      logoutUser: async () => {
        await deleteAuthToken();
        set({ currentUser: null, token: null });
      },

      toggleTheme: () => set((state) => ({ darkTheme: !state.darkTheme })),
      setRememberMe: (value: boolean) => set({ rememberMe: value }),
    }),
    {
      name: '@zustand_user_settings_storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Зберігаємо в AsyncStorage лише неконфіденційні дані (історію та налаштування)
      partialize: (state) => ({
        users: state.users,
        darkTheme: state.darkTheme,
        rememberMe: state.rememberMe,
      }),
    }
  )
);