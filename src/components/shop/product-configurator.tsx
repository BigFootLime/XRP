"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

import { ConfiguratorPreview } from "@/components/shop/configurator-preview";
import { useCart } from "@/components/providers/cart-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { calculateConfiguredUnitPrice, buildCartLine, ENGRAVING_TEXT_LIMIT, getProductColorOption, validateEngravingInput } from "@/lib/services/pricing";
import { formatPrice } from "@/lib/utils/currency";
import type { EngravingType, Product } from "@/lib/types";

interface ProductConfiguratorProps {
  product: Product;
  compact?: boolean;
}

export function ProductConfigurator({ product, compact = false }: ProductConfiguratorProps) {
  const { addLine } = useCart();
  const [variantColor, setVariantColor] = useState(product.defaultColor);
  const [engravingType, setEngravingType] = useState<EngravingType>(null);
  const [engravingValue, setEngravingValue] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const colorOption = useMemo(
    () => getProductColorOption(product, variantColor),
    [product, variantColor]
  );

  const validation = useMemo(
    () => validateEngravingInput(engravingType, engravingValue || null),
    [engravingType, engravingValue]
  );

  const unitPrice = useMemo(
    () => calculateConfiguredUnitPrice(product, variantColor, engravingType),
    [product, variantColor, engravingType]
  );

  function handleAddToCart() {
    if (!validation.valid) {
      setFeedback(validation.message);
      return;
    }

    const line = buildCartLine(
      product,
      {
        productId: product.id,
        variantColor,
        engravingType,
        engravingValue: engravingType ? engravingValue : null
      },
      quantity
    );

    addLine(line);
    setFeedback("Configuration ajoutée au panier.");
  }

  return (
    <Card className="overflow-hidden p-0">
      <CardContent className={`grid gap-0 ${compact ? "lg:grid-cols-[0.95fr_1.05fr]" : "xl:grid-cols-[1.08fr_0.92fr]"}`}>
        <div className="p-6 lg:p-8 xl:p-10">
          <div className="mb-6 flex items-center justify-between">
            <Badge>{colorOption.label}</Badge>
            <span className="text-xs uppercase tracking-[0.22em] text-white/45">Aperçu en direct</span>
          </div>
          <ConfiguratorPreview
            src={colorOption.assetPath}
            productName={product.name}
            textTone={colorOption.textTone}
            engravingType={engravingType}
            engravingValue={engravingValue || null}
          />
          {!compact ? (
            <div className="mt-6 grid gap-4 rounded-[26px] bg-white/[0.045] p-6 text-sm text-white/62 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
              <div className="flex items-center justify-between">
                <span>Collection</span>
                <span className="text-white">{product.collection}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Délai atelier</span>
                <span className="text-white">{product.leadTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Configuration</span>
                <span className="text-white">{formatPrice(unitPrice)}</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="space-y-8 bg-white/[0.02] p-6 lg:p-8 xl:p-10">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">Configurateur</p>
                <h3 className="mt-2 font-display text-[2.2rem] font-semibold tracking-[-0.05em] text-white">
                  {product.name}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">À partir de</p>
                <p className="mt-2 text-[1.35rem] font-medium text-metal-warm">{formatPrice(unitPrice)}</p>
              </div>
            </div>
            <p className="max-w-xl text-[15px] leading-7 text-white/58">{product.tagline}</p>
          </div>

          <Separator />

          <div className="space-y-5">
            <Label>Finition</Label>
            <div className="grid gap-3 sm:grid-cols-3">
              {product.colors.map((color) => {
                const active = color.value === variantColor;

                return (
                  <motion.button
                    key={color.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVariantColor(color.value)}
                    whileHover={{ y: -3, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`rounded-[26px] px-5 py-5 text-left transition ${
                      active
                        ? "bg-white/[0.09] shadow-[inset_0_0_0_1px_rgba(215,201,182,0.3),0_20px_40px_rgba(181,148,82,0.12)]"
                        : "bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] hover:bg-white/[0.07]"
                    }`}
                  >
                    <div className="mb-4 h-3 w-16 rounded-full" style={{ background: color.swatch }} />
                    <p className="text-[15px] text-white">{color.label}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/42">
                      {color.surcharge > 0 ? `+ ${formatPrice(color.surcharge)}` : "Inclus"}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="space-y-5">
            <Label>Gravure</Label>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { value: null, label: "Sans gravure" },
                { value: "text", label: "Texte" },
                { value: "emoji", label: "Emoji" }
              ].map((option) => {
                const active = option.value === engravingType;

                return (
                  <motion.button
                    key={String(option.label)}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setEngravingType(option.value as EngravingType);
                      setFeedback(null);
                      if (option.value === null) {
                        setEngravingValue("");
                      }
                    }}
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`rounded-[24px] px-4 py-4 text-sm transition ${
                      active
                        ? "bg-white/[0.09] text-white shadow-[inset_0_0_0_1px_rgba(215,201,182,0.24)]"
                        : "bg-white/[0.04] text-white/65 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] hover:text-white hover:bg-white/[0.07]"
                    }`}
                  >
                    {option.label}
                  </motion.button>
                );
              })}
            </div>

            {engravingType ? (
              <div className="space-y-3 rounded-[26px] bg-white/[0.04] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
                <Input
                  value={engravingValue}
                  maxLength={engravingType === "text" ? ENGRAVING_TEXT_LIMIT : 2}
                  placeholder={engravingType === "text" ? "Ex. A. Martin" : "✦"}
                  onChange={(event) => {
                    setEngravingValue(event.target.value);
                    setFeedback(null);
                  }}
                />
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/42">
                  <span>{engravingType === "text" ? `Jusqu'à ${ENGRAVING_TEXT_LIMIT} caractères` : "Un emoji simple"}</span>
                  <span>+ {formatPrice(product.engravingPrice)}</span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-4">
            <Label>Quantité</Label>
            <div className="inline-flex items-center rounded-[26px] bg-white/[0.04] p-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
              <Button variant="ghost" size="sm" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
                -
              </Button>
              <span className="min-w-12 text-center text-sm text-white">{quantity}</span>
              <Button variant="ghost" size="sm" onClick={() => setQuantity((value) => Math.min(10, value + 1))}>
                +
              </Button>
            </div>
          </div>

          <div className="rounded-[28px] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_18px_50px_rgba(0,0,0,0.16)]">
            <div className="flex items-center justify-between text-sm text-white/58">
              <span>Montant estimé</span>
              <span className="text-[1.35rem] font-medium text-white">{formatPrice(unitPrice * quantity)}</span>
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/38">
              Configuration conservée dans le panier et transmise au checkout.
            </p>
          </div>

          {feedback ? (
            <p className={`text-[15px] ${validation.valid ? "text-metal-warm" : "text-[#f59f86]"}`}>{feedback}</p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <Button variant="metal" size="lg" onClick={handleAddToCart}>
              Ajouter au panier
            </Button>
            <Link href="/panier" className="inline-flex items-center rounded-[28px] bg-white/[0.05] px-5 py-3 text-sm tracking-[-0.01em] text-white/72 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] transition duration-200 hover:scale-[1.02] hover:text-white hover:bg-white/[0.08] active:scale-[0.985]">
              Voir le panier
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
