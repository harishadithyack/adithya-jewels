import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ─── Cart Store ───────────────────────────────────────────────────────────────
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      promoCode: null,
      discount: 0,

      openCart:  () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (product, selectedSize, quantity = 1) => {
        const items = get().items;
        const key = `${product.id}-${selectedSize}`;
        const existing = items.find((i) => i.key === key);
        if (existing) {
          set({ items: items.map((i) => i.key === key ? { ...i, quantity: i.quantity + quantity } : i) });
        } else {
          set({ items: [...items, { ...product, selectedSize, quantity, key }] });
        }
      },

      removeItem: (key) => set({ items: get().items.filter((i) => i.key !== key) }),

      updateQuantity: (key, quantity) => {
        if (quantity < 1) { get().removeItem(key); return; }
        set({ items: get().items.map((i) => i.key === key ? { ...i, quantity } : i) });
      },

      applyPromo: (code) => {
        const codes = { ADITHYA10: 10, WELCOME15: 15, BRIDAL20: 20 };
        if (codes[code.toUpperCase()]) {
          set({ promoCode: code.toUpperCase(), discount: codes[code.toUpperCase()] });
          return { success: true, discount: codes[code.toUpperCase()] };
        }
        return { success: false };
      },

      clearCart: () => set({ items: [], promoCode: null, discount: 0 }),

      // Computed helpers (called as functions since Zustand doesn't support getters well)
      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getTotal: () => {
        const sub = get().getSubtotal();
        return sub - (sub * get().discount) / 100;
      },
      getCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'adithya-cart' }
  )
);

// ─── Wishlist Store ───────────────────────────────────────────────────────────
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) => {
        const exists = get().items.find((i) => i.id === product.id);
        set({ items: exists ? get().items.filter((i) => i.id !== product.id) : [...get().items, product] });
      },
      isWishlisted: (id) => get().items.some((i) => i.id === id),
    }),
    { name: 'adithya-wishlist' }
  )
);

// ─── Auth Store ───────────────────────────────────────────────────────────────
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      login:  (userData) => set({ user: userData, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
      updateUser: (data) => set((s) => ({ user: { ...s.user, ...data } })),
    }),
    { name: 'adithya-auth' }
  )
);

// ─── Order Store ──────────────────────────────────────────────────────────────
export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [],
      currentOrder: null,
      addOrder: (order) => set({ orders: [order, ...get().orders], currentOrder: order }),
      setCurrentOrder: (order) => set({ currentOrder: order }),
    }),
    { name: 'adithya-orders' }
  )
);
