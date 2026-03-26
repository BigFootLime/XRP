"use client";

import { Minus, Plus, Trash2 } from "lucide-react";

import { ConfiguratorPreview } from "@/components/shop/configurator-preview";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils/currency";
import type { CartLine } from "@/lib/types";

interface CartLineItemProps {
  line: CartLine;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartLineItem({ line, onUpdateQuantity, onRemove }: CartLineItemProps) {
  return (
    <div className="grid gap-6 rounded-[30px] bg-[linear-gradient(180deg,rgba(18,20,26,0.86),rgba(9,11,15,0.74))] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)] lg:grid-cols-[0.42fr_0.58fr] lg:p-7">
      <ConfiguratorPreview
        src={line.previewAsset}
        productName={line.name}
        textTone={line.variantColor === "black" ? "light" : "dark"}
        engravingType={line.engravingType}
        engravingValue={line.engravingValue}
      />

      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">{line.collection}</p>
            <h3 className="mt-2 font-display text-[2rem] font-semibold tracking-[-0.05em] text-white">{line.name}</h3>
            <p className="mt-2 text-[15px] leading-7 text-white/56">{line.finishLabel}</p>
          </div>
          <p className="text-[1.2rem] font-medium text-metal-warm">{formatPrice(line.unitPrice * line.quantity)}</p>
        </div>

        <div className="grid gap-2 text-[15px] text-white/54">
          <p>Couleur: {line.variantColor}</p>
          <p>Gravure: {line.engravingValue ?? "Aucune"}</p>
          <p>{line.leadTime}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-[24px] bg-white/[0.05] p-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
            <Button variant="ghost" size="sm" onClick={() => onUpdateQuantity(line.quantity - 1)}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="min-w-10 text-center text-sm text-white">{line.quantity}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onUpdateQuantity(line.quantity + 1)}
              disabled={line.quantity >= 10}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="ghost" size="sm" onClick={onRemove}>
            <Trash2 className="h-4 w-4" />
            Retirer
          </Button>
        </div>
      </div>
    </div>
  );
}
