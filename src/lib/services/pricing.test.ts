import { describe, expect, it } from "vitest";

import type { Product } from "../types";
import { buildCartLine, calculateCartTotals, calculateConfiguredUnitPrice, validateEngravingInput } from "./pricing";

const fixtureProduct: Product = {
  id: "pen-xrp-01",
  slug: "xrp-01",
  name: "XRP 01",
  shortName: "XRP 01",
  tagline: "Fixture produit",
  excerpt: "Fixture produit",
  seoTitle: "XRP 01",
  seoDescription: "Fixture produit",
  collection: "Collection XRP Signature",
  basePrice: 420,
  engravingPrice: 35,
  leadTime: "Expédition en 4 à 6 jours ouvrés",
  defaultColor: "silver",
  heroAsset: "/products/pen/pen-hero.png",
  sideAsset: "/products/pen/pen-side.png",
  detailAssets: ["/products/pen/pen-detail-tip.png", "/products/pen/pen-detail-body.png"],
  colors: [
    {
      value: "silver",
      label: "Argent satiné",
      finish: "Brossage froid",
      assetPath: "/products/pen/pen-silver.png",
      surcharge: 0,
      swatch: "linear-gradient(135deg, #f1f3f5 0%, #acb5bd 100%)",
      textTone: "dark"
    },
    {
      value: "black",
      label: "Noir profond",
      finish: "Anodisation mate",
      assetPath: "/products/pen/pen-black.png",
      surcharge: 45,
      swatch: "linear-gradient(135deg, #24262b 0%, #08090b 100%)",
      textTone: "light"
    },
    {
      value: "gold",
      label: "Or mat",
      finish: "PVD champagne",
      assetPath: "/products/pen/pen-gold.png",
      surcharge: 120,
      swatch: "linear-gradient(135deg, #f7ebc4 0%, #b59452 100%)",
      textTone: "dark"
    }
  ],
  features: [],
  craftsmanship: [],
  highlights: [],
  specifications: []
};

describe("pricing service", () => {
  it("adds color surcharge and engraving price", () => {
    const price = calculateConfiguredUnitPrice(fixtureProduct, "gold", "text");

    expect(price).toBe(fixtureProduct.basePrice + 120 + fixtureProduct.engravingPrice);
  });

  it("rejects invalid emoji engraving", () => {
    const validation = validateEngravingInput("emoji", "AB");

    expect(validation.valid).toBe(false);
  });

  it("calculates cart totals including shipping threshold", () => {
    const line = buildCartLine(
      fixtureProduct,
      {
        productId: fixtureProduct.id,
        variantColor: "silver",
        engravingType: null,
        engravingValue: null
      },
      1
    );

    const totals = calculateCartTotals([line]);

    expect(totals.subtotal).toBe(fixtureProduct.basePrice);
    expect(totals.shipping).toBe(24);
    expect(totals.total).toBe(fixtureProduct.basePrice + 24);
  });
});
