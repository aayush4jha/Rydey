import { create } from "zustand";
import type { User } from "@rydey/shared";
import { api, setToken } from "../lib/api";

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  init: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signup: (body: { name: string; email: string; password: string; phone?: string }) => Promise<void>;
  demoLogin: () => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  error: null,
  async init() {
    const token = localStorage.getItem("rydey.token");
    if (!token) {
      set({ loading: false });
      return;
    }
    try {
      const user = await api.me();
      set({ user, loading: false });
    } catch {
      setToken(null);
      set({ user: null, loading: false });
    }
  },
  async login(email, password) {
    set({ loading: true, error: null });
    try {
      const res = await api.login({ email, password });
      setToken(res.token);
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
      setToken(res.token);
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
      setToken(res.token);
      set({ user: res.user, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      throw e;
    }
  },
  logout() {
    setToken(null);
    set({ user: null });
  },
  async refresh() {
    try {
      const user = await api.me();
      set({ user });
    } catch {
      /* noop */
    }
  },
}));
