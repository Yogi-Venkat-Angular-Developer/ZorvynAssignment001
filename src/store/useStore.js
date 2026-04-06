import { create } from "zustand";
import { transactions as initialData } from "../data/mockData";

// ---------- Helpers ----------
const load = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

const save = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// ---------- STORE ----------
export const useStore = create((set) => ({
  transactions: load("transactions", initialData),
  user: load("user", null),
  isLoggedIn: load("isLoggedIn", false),
  role: load("role", "viewer"),
  loginTime: load("loginTime", null),

  search: "",
  filter: "all",

  // ---------- LOGIN ----------
  login: (role) => {
    const time = new Date().toLocaleString();

    save("isLoggedIn", true);
    save("role", role);
    save("loginTime", time);

    set({
      isLoggedIn: true,
      role,
      loginTime: time,
    });
  },

  logout: () => {
    localStorage.clear();
    set({
      isLoggedIn: false,
      user: null,
      transactions: initialData,
    });
  },

  // ---------- USER ----------
  setUser: (user) => {
    save("user", user);
    set({ user });
  },

  // ---------- FILTER ----------
  setSearch: (search) => set({ search }),
  setFilter: (filter) => set({ filter }),

  // ---------- TRANSACTIONS ----------
  addTransaction: (tx) =>
    set((state) => {
      const updated = [...state.transactions, tx];
      save("transactions", updated);
      return { transactions: updated };
    }),

  // ✅ FIXED UPDATE (IMPORTANT)
  updateTransaction: (updatedTx) =>
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === updatedTx.id
          ? { ...t, ...updatedTx } // merge properly
          : t
      );

      save("transactions", updated);
      return { transactions: updated };
    }),

  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      save("transactions", updated);
      return { transactions: updated };
    }),
}));