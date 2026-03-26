import type { VariantColor } from "@/lib/types";

export const penAssets = {
  marketing: {
    hero: "/products/pen/pen-hero.png",
    side: "/products/pen/pen-side.png",
    detailTip: "/products/pen/pen-detail-tip.png",
    detailBody: "/products/pen/pen-detail-body.png"
  },
  boutique: {
    silver: "/products/pen/pen-silver.png",
    black: "/products/pen/pen-black.png",
    gold: "/products/pen/pen-gold.png"
  }
} as const;

export function getPenColorAsset(color: VariantColor) {
  return penAssets.boutique[color];
}

export function getPrimaryPenAsset(color: VariantColor) {
  return getPenColorAsset(color) ?? penAssets.marketing.hero;
}

export function getDetailPenAssets() {
  return [penAssets.marketing.detailTip, penAssets.marketing.detailBody];
}
