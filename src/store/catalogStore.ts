// ============================================================================
// CATALOG STORE
// ============================================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, Category } from '@/types';

interface CatalogState {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Recently viewed
  recentlyViewed: Product[];
  addToRecentlyViewed: (product: Product) => void;

  // Filters
  filters: ProductFilters;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;

  // UI state
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  addedAt: string;
}

export interface ProductFilters {
  search: string;
  categoryId: string | null;
  brand: string | null;
  condition: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  inStockOnly: boolean;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

const defaultFilters: ProductFilters = {
  search: '',
  categoryId: null,
  brand: null,
  condition: null,
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set, get) => ({
      // Cart
      cart: [],
      addToCart: (product, quantity = 1) => {
        const cart = get().cart;
        const existing = cart.find(item => item.productId === product.id);
        if (existing) {
          set({ cart: cart.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item) });
        } else {
          set({ cart: [...cart, { productId: product.id, product, quantity, addedAt: new Date().toISOString() }] });
        }
      },
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.productId !== productId) });
      },
      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set({ cart: get().cart.map(item => item.productId === productId ? { ...item, quantity } : item) });
      },
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => {
        return get().cart.reduce((total, item) => {
          const price = item.product.promotionalPrice || item.product.price;
          return total + price * item.quantity;
        }, 0);
      },
      getCartItemCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      // Wishlist
      wishlist: [],
      toggleWishlist: (productId) => {
        const wishlist = get().wishlist;
        if (wishlist.includes(productId)) {
          set({ wishlist: wishlist.filter(id => id !== productId) });
        } else {
          set({ wishlist: [...wishlist, productId] });
        }
      },
      isInWishlist: (productId) => get().wishlist.includes(productId),

      // Recently viewed
      recentlyViewed: [],
      addToRecentlyViewed: (product) => {
        const viewed = get().recentlyViewed.filter(p => p.id !== product.id);
        set({ recentlyViewed: [product, ...viewed].slice(0, 10) });
      },

      // Filters
      filters: defaultFilters,
      setFilters: (newFilters) => set({ filters: { ...get().filters, ...newFilters } }),
      resetFilters: () => set({ filters: defaultFilters }),

      // UI state
      sidebarOpen: false,
      toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'bicicletaria-catalog',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
      }),
    }
  )
);