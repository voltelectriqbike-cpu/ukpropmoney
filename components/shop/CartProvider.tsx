'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ProductCurrency } from '@/lib/products';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  denomination: string;
  currency: ProductCurrency;
  image: string;
  variationId: string;
  variationLabel: string;
  unitPrice: number;
  yieldsWorth: string;
  noteCount: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  totalItems: number;
  subtotalsByCurrency: { GBP: number; EUR: number };
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateQuantity: (productId: string, variationId: string, quantity: number) => void;
  removeItem: (productId: string, variationId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'ukpropmoney_bag_v2';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('ukpropmoney_bag_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const normalized = parsed.map((item) => ({
            ...item,
            currency: item.currency === 'EUR' ? 'EUR' : 'GBP',
          })) as CartItem[];
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(normalized);
        }
      }
    } catch {
      // ignore invalid storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items, hydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((newItem: Omit<CartItem, 'quantity'>, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(99, quantity));
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === newItem.productId && i.variationId === newItem.variationId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(99, next[idx].quantity + safeQty) };
        return next;
      }
      return [...prev, { ...newItem, quantity: safeQty }];
    });
    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback(
    (productId: string, variationId: string, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) =>
          prev.filter((i) => !(i.productId === productId && i.variationId === variationId))
        );
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.variationId === variationId
            ? { ...i, quantity: Math.min(99, quantity) }
            : i
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, variationId: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variationId === variationId))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalsByCurrency = items.reduce(
    (acc, item) => {
      const cur = item.currency === 'EUR' ? 'EUR' : 'GBP';
      acc[cur] += item.unitPrice * item.quantity;
      return acc;
    },
    { GBP: 0, EUR: 0 }
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        totalItems,
        subtotalsByCurrency,
        openDrawer,
        closeDrawer,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
