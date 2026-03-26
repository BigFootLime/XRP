import type { CartConfiguration, CartLine, CartTotals, EngravingType, Product, VariantColor } from "@/lib/types";

export const ENGRAVING_TEXT_LIMIT = 12;

const singleEmojiPattern = /^\p{Extended_Pictographic}$/u;

export function getProductColorOption(product: Product, color: VariantColor) {
  return product.colors.find((option) => option.value === color) ?? product.colors[0];
}

export function sanitizeEngravingValue(engravingType: EngravingType, engravingValue: string | null) {
  if (!engravingType) {
    return null;
  }

  const normalized = engravingValue?.trim() ?? "";

  if (engravingType === "text") {
    return Array.from(normalized).slice(0, ENGRAVING_TEXT_LIMIT).join("") || null;
  }

  return normalized || null;
}

export function validateEngravingInput(engravingType: EngravingType, engravingValue: string | null) {
  if (!engravingType) {
    return { valid: true } as const;
  }

  const normalized = sanitizeEngravingValue(engravingType, engravingValue);

  if (!normalized) {
    return {
      valid: false,
      message: "Ajoutez un texte court ou un emoji pour poursuivre."
    } as const;
  }

  if (engravingType === "text" && Array.from(normalized).length > ENGRAVING_TEXT_LIMIT) {
    return {
      valid: false,
      message: `La gravure texte est limitée à ${ENGRAVING_TEXT_LIMIT} caractères.`
    } as const;
  }

  if (engravingType === "emoji" && !singleEmojiPattern.test(normalized)) {
    return {
      valid: false,
      message: "Choisissez un seul emoji simple pour la gravure."
    } as const;
  }

  return { valid: true } as const;
}

export function calculateConfiguredUnitPrice(
  product: Product,
  variantColor: VariantColor,
  engravingType: EngravingType
) {
  const colorOption = getProductColorOption(product, variantColor);

  return product.basePrice + colorOption.surcharge + (engravingType ? product.engravingPrice : 0);
}

export function buildCartLine(product: Product, configuration: CartConfiguration, quantity = 1): CartLine {
  const engravingCheck = validateEngravingInput(
    configuration.engravingType,
    configuration.engravingValue
  );

  if (!engravingCheck.valid) {
    throw new Error(engravingCheck.message);
  }

  const colorOption = getProductColorOption(product, configuration.variantColor);

  return {
    id: globalThis.crypto.randomUUID(),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    collection: product.collection,
    finishLabel: colorOption.label,
    previewAsset: colorOption.assetPath,
    quantity,
    unitPrice: calculateConfiguredUnitPrice(
      product,
      configuration.variantColor,
      configuration.engravingType
    ),
    leadTime: product.leadTime,
    variantColor: configuration.variantColor,
    engravingType: configuration.engravingType,
    engravingValue: sanitizeEngravingValue(
      configuration.engravingType,
      configuration.engravingValue
    )
  };
}

export function calculateCartTotals(lines: CartLine[]): CartTotals {
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const shipping = subtotal >= 900 ? 0 : itemCount > 0 ? 24 : 0;

  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    itemCount
  };
}
