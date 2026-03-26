import type { VariantColor } from "@/lib/types/product";

export type EngravingType = "text" | "emoji" | null;

export interface CartConfiguration {
  productId: string;
  variantColor: VariantColor;
  engravingType: EngravingType;
  engravingValue: string | null;
}

export interface CartLine extends CartConfiguration {
  id: string;
  slug: string;
  name: string;
  collection: string;
  finishLabel: string;
  previewAsset: string;
  quantity: number;
  unitPrice: number;
  leadTime: string;
}

export interface CartTotals {
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
}
