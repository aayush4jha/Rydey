import { create } from "zustand";
import type { User } from "@rydey/shared";
import { api, setToken, getToken } from "../lib/api";

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  init: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signup: (body: { name: string; email: string; password: string; phone?: string }) => Promise<void>;
  demoLogin: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  error: null,
  async init() {
    const token = await getToken();
    if (!token) {
      set({ loading: false });
      return;
    }
    try {
      const user = await api.me();
      set({ user, loading: false });
    } catch {
      await setToken(null);
      set({ user: null, loading: false });
    }
  },
  async login(email, password) {
    set({ loading: true, error: null });
    try {
      const res = await api.login({ email, password });
      await setToken(res.token);
      set({ user: res.user, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      throw e;
    }
  },
  async signup(body) {
    set({ loading: true, error: null });
    try {
      const res = await api.signup(body);
      await setToken(res.token);
      set({ user: res.user, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      throw e;
    }
  },
  async demoLogin() {
    set({ loading: true, error: null });
    try {
      const res = await api.demoLogin();
      await setToken(res.token);
      set({ user: res.user, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      throw e;
    }
  },
  async logout() {
    await setToken(null);
    set({ user: null });
  },
}));
