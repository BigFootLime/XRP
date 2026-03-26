"use client";

import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react";

import { calculateCartTotals } from "@/lib/services/pricing";
import type { CartLine, CartTotals } from "@/lib/types";

const CART_STORAGE_KEY = "xrp-croix-rousse-precision-cart";
const MAX_CART_QUANTITY = 10;

interface CartContextValue {
  lines: CartLine[];
  totals: CartTotals;
  hasHydrated: boolean;
  addLine: (line: CartLine) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function haveSameConfiguration(a: CartLine, b: CartLine) {
  return (
    a.productId === b.productId &&
    a.variantColor === b.variantColor &&
    a.engravingType === b.engravingType &&
    a.engravingValue === b.engravingValue
  );
}

export function CartProvider({ children }: PropsWithChildren) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        setLines(JSON.parse(storedCart) as CartLine[]);
      }
    } catch {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hasHydrated]);

  const totals = useMemo(() => calculateCartTotals(lines), [lines]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      totals,
      hasHydrated,
      addLine: (line) => {
        setLines((current) => {
          const existing = current.find((entry) => haveSameConfiguration(entry, line));

          if (!existing) {
            return [{ ...line, quantity: Math.min(line.quantity, MAX_CART_QUANTITY) }, ...current];
          }

          return current.map((entry) =>
            entry.id === existing.id
              ? { ...entry, quantity: Math.min(entry.quantity + line.quantity, MAX_CART_QUANTITY) }
              : entry
          );
        });
      },
      updateQuantity: (lineId, quantity) => {
        if (quantity <= 0) {
          setLines((current) => current.filter((line) => line.id !== lineId));
          return;
        }

        setLines((current) =>
          current.map((line) =>
            line.id === lineId ? { ...line, quantity: Math.min(quantity, MAX_CART_QUANTITY) } : line
          )
        );
      },
      removeLine: (lineId) => {
        setLines((current) => current.filter((line) => line.id !== lineId));
      },
      clearCart: () => {
        setLines([]);
      }
    }),
    [lines, totals, hasHydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
