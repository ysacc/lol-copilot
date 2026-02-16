import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import axios from 'axios';
import type { User, AuthResponse } from '../../../types/index';

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    login: (email: string, pass: string) => Promise<void>;
    logout: () => void;
    refresh: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            login: async (email, pass) => {
                set({ isLoading: true, error: null });
                try {
                    // Note: In a real app, use a configured axios instance from src/api
                    const { data } = await axios.post<AuthResponse>('/api/auth/login', { email, pass });
                    set({
                        user: data.user,
                        accessToken: data.accessToken,
                        refreshToken: data.refreshToken,
                        isAuthenticated: true,
                        isLoading: false
                    });
                } catch (error: any) {
                    set({ error: error.response?.data?.message || 'Login failed', isLoading: false });
                }
            },

            logout: () => {
                set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
            },

            refresh: async () => {
                const { refreshToken } = get();
                if (!refreshToken) return;

                try {
                    const { data } = await axios.post('/api/auth/refresh', { refreshToken });
                    set({ accessToken: data.accessToken, refreshToken: data.refreshToken });
                } catch (err) {
                    get().logout();
                }
            }
        }),
        {
            name: 'lol-auth-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
