import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: number;
  color?: string;
  qty: number;
};

type State = {
  items: CartItem[];
  add: (i: CartItem) => void;
  remove: (id: string, size?: number) => void;
  setQty: (id: string, qty: number, size?: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<State>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) =>
        set((s) => {
          const idx = s.items.findIndex(
            (i) => i.id === item.id && i.size === item.size,
          );
          if (idx >= 0) {
            const next = [...s.items];
            next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
            return { items: next };
          }
          return { items: [...s.items, item] };
        }),
      remove: (id, size) =>
        set((s) => ({
          items: s.items.filter((i) => !(i.id === id && i.size === size)),
        })),
      setQty: (id, qty, size) =>
        set((s) => ({
          items: s.items.map((i) =>
            i.id === id && i.size === size ? { ...i, qty: Math.max(1, qty) } : i,
          ),
        })),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((a, b) => a + b.qty, 0),
      subtotal: () => get().items.reduce((a, b) => a + b.qty * b.price, 0),
    }),
    { name: "luxreve-cart" },
  ),
);