"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Path } from "react-hook-form";

import { useCart } from "@/components/providers/cart-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { customerSchema, type CheckoutCustomerInput } from "@/lib/schemas/checkout";
import { formatPrice } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

export function CheckoutClient() {
  const { lines, totals, hasHydrated, clearCart } = useCart();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const form = useForm<CheckoutCustomerInput>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      postalCode: "",
      city: "",
      country: "France"
    }
  });

  const fields: Array<{
    name: Path<CheckoutCustomerInput>;
    label: string;
    type?: string;
    full?: boolean;
  }> = [
    { name: "firstName", label: "Prénom" },
    { name: "lastName", label: "Nom" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Téléphone" },
    { name: "company", label: "Société" },
    { name: "country", label: "Pays" },
    { name: "addressLine1", label: "Adresse", full: true },
    { name: "addressLine2", label: "Complément d'adresse", full: true },
    { name: "postalCode", label: "Code postal" },
    { name: "city", label: "Ville" }
  ];

  async function onSubmit(values: CheckoutCustomerInput) {
    setSubmitError(null);

    const response = await fetch("/api/checkout/session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        customer: values,
        lines: lines.map((line) => ({
          productId: line.productId,
          variantColor: line.variantColor,
          engravingType: line.engravingType,
          engravingValue: line.engravingValue,
          quantity: line.quantity
        }))
      })
    });

    const data = (await response.json()) as { redirectUrl?: string; mode?: "mock" | "stripe"; message?: string };

    if (!response.ok || !data.redirectUrl) {
      setSubmitError(data.message ?? "Impossible de préparer la session de paiement pour le moment.");
      return;
    }

    if (data.mode === "mock") {
      clearCart();
    }

    window.location.href = data.redirectUrl;
  }

  if (!hasHydrated) {
    return <div className="py-24 text-sm text-white/50">Préparation du checkout...</div>;
  }

  if (lines.length === 0) {
    return (
      <Card className="p-12 text-center">
        <CardContent className="space-y-6 p-0">
          <p className="text-xs uppercase tracking-[0.24em] text-white/40">Checkout indisponible</p>
          <h2 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] font-semibold tracking-[-0.06em] text-white">
            Ajoutez d’abord une configuration.
          </h2>
          <p className="mx-auto max-w-xl text-[15px] leading-8 text-white/56">
            Le tunnel d’achat s’appuie sur les lignes panier validées avant la création de session de paiement.
          </p>
          <div className="flex justify-center">
            <Link href="/boutique" className={buttonVariants({ variant: "metal", size: "lg" })}>
              Retour à la boutique
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
      <Card>
        <CardContent className="space-y-8 p-0">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">Informations client</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.6rem)] font-semibold tracking-[-0.06em] text-white">
              Finaliser votre pièce.
            </h2>
          </div>

          <form className="grid gap-6 md:grid-cols-2" onSubmit={form.handleSubmit(onSubmit)}>
            {fields.map((field) => {
              const error = form.formState.errors[field.name];

              return (
                <div key={field.name} className={field.full ? "space-y-2.5 md:col-span-2" : "space-y-2.5"}>
                  <Label htmlFor={field.name}>{field.label}</Label>
                  <Input id={field.name} type={field.type ?? "text"} {...form.register(field.name)} />
                  {error ? <p className="text-xs text-[#f59f86]">{error.message}</p> : null}
                </div>
              );
            })}

            {submitError ? <p className="md:col-span-2 text-sm text-[#f59f86]">{submitError}</p> : null}

            <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
              <Button variant="metal" size="lg" type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Préparation..." : "Accéder au paiement"}
              </Button>
              <Link href="/panier" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "justify-center")}>
                Retour panier
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit lg:sticky lg:top-24">
        <CardContent className="space-y-6 p-0">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">Paiement</p>
            <h3 className="mt-3 font-display text-[2rem] font-semibold tracking-[-0.05em] text-white">
              Session Stripe prête.
            </h3>
          </div>

          <div className="space-y-3 text-sm text-white/58">
            {lines.map((line) => (
              <div key={line.id} className="flex items-start justify-between gap-4 rounded-[24px] bg-white/[0.04] px-5 py-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
                <div>
                  <p className="text-white">{line.name}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/38">
                    {line.finishLabel}
                    {line.engravingValue ? ` • ${line.engravingValue}` : ""}
                  </p>
                </div>
                <span className="text-white">{formatPrice(line.unitPrice * line.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4 rounded-[26px] bg-white/[0.04] p-5 text-sm text-white/58 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
            <div className="flex items-center justify-between">
              <span>Sous-total</span>
              <span className="text-white">{formatPrice(totals.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Livraison</span>
              <span className="text-white">{totals.shipping === 0 ? "Offerte" : formatPrice(totals.shipping)}</span>
            </div>
            <div className="flex items-center justify-between text-base">
              <span>Total</span>
              <span className="text-white">{formatPrice(totals.total)}</span>
            </div>
          </div>

          <p className="text-[11px] uppercase tracking-[0.18em] text-white/38">
            Sans clés Stripe, l’environnement bascule proprement en mode mock vers la page de remerciement.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
