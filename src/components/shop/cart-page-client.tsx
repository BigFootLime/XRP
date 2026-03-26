"use client";

import Link from "next/link";

import { useCart } from "@/components/providers/cart-provider";
import { CartLineItem } from "@/components/shop/cart-line-item";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

export function CartPageClient() {
  const { lines, totals, hasHydrated, updateQuantity, removeLine, clearCart } = useCart();

  if (!hasHydrated) {
    return <div className="py-24 text-sm text-white/50">Chargement du panier...</div>;
  }

  if (lines.length === 0) {
    return (
      <Card className="p-12 text-center">
        <CardContent className="space-y-6 p-0">
          <p className="text-xs uppercase tracking-[0.24em] text-white/40">Panier vide</p>
          <h2 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] font-semibold tracking-[-0.06em] text-white">
            Votre sélection mérite sa première pièce.
          </h2>
          <p className="mx-auto max-w-xl text-[15px] leading-8 text-white/56">
            Configurez une première finition, ajoutez une gravure puis revenez ici pour finaliser le paiement.
          </p>
          <div className="flex justify-center">
            <Link href="/boutique" className={buttonVariants({ variant: "metal", size: "lg" })}>
              Explorer la boutique
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-5">
        {lines.map((line) => (
          <CartLineItem
            key={line.id}
            line={line}
            onUpdateQuantity={(quantity) => updateQuantity(line.id, quantity)}
            onRemove={() => removeLine(line.id)}
          />
        ))}
      </div>

      <Card className="h-fit lg:sticky lg:top-24">
        <CardContent className="space-y-6 p-0">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">Récapitulatif</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.5rem)] font-semibold tracking-[-0.06em] text-white">
              Prêt à finaliser.
            </h2>
          </div>

          <div className="space-y-4 rounded-[26px] bg-white/[0.04] p-5 text-sm text-white/58 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
            <div className="flex items-center justify-between">
              <span>Sous-total</span>
              <span className="text-white">{formatPrice(totals.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Livraison premium</span>
              <span className="text-white">{totals.shipping === 0 ? "Offerte" : formatPrice(totals.shipping)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-white/8 pt-4 text-base">
              <span>Total</span>
              <span className="text-white">{formatPrice(totals.total)}</span>
            </div>
          </div>

          <p className="text-[11px] uppercase tracking-[0.18em] text-white/38">
            Validation finale des prix côté serveur avant création de session Stripe.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/checkout" className={buttonVariants({ variant: "metal", size: "lg" })}>
              Passer au checkout
            </Link>
            <Button variant="ghost" size="lg" onClick={clearCart}>
              Vider le panier
            </Button>
          </div>

          <Link href="/boutique" className={cn(buttonVariants({ variant: "secondary" }), "w-full justify-center")}>
            Continuer mes achats
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
