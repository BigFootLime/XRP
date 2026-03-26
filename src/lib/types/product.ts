export type VariantColor = "silver" | "black" | "gold";

export interface ProductColorOption {
  value: VariantColor;
  label: string;
  finish: string;
  assetPath: string;
  surcharge: number;
  swatch: string;
  textTone: "light" | "dark";
}

export interface ProductHighlight {
  title: string;
  description: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  collection: string;
  basePrice: number;
  engravingPrice: number;
  leadTime: string;
  defaultColor: VariantColor;
  heroAsset: string;
  sideAsset: string;
  detailAssets: string[];
  colors: ProductColorOption[];
  features: string[];
  craftsmanship: string[];
  highlights: ProductHighlight[];
  specifications: ProductSpecification[];
}
