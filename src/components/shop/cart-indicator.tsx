"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/providers/cart-provider";

export function CartIndicator() {
  const { totals, hasHydrated } = useCart();

  return (
    <Link
      href="/panier"
      className="inline-flex items-center gap-2 rounded-[var(--radius)] bg-white/[0.05] px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/75 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] transition duration-200 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metal-warm/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <ShoppingBag className="h-4 w-4" />
      <span>Panier</span>
      <span className="rounded-full bg-metal-warm px-2 py-0.5 text-[10px] text-black">
        {hasHydrated ? totals.itemCount : 0}
      </span>
    </Link>
  );
}
