import "server-only";

import { createErpClient } from "@/lib/api/erp-client";
import { products } from "@/lib/data/products";
import type { Order, Product } from "@/lib/types";

export interface ErpCatalogRecord {
  sku: string;
  slug: string;
  name: string;
  description: string;
  collection: string;
  basePrice: number;
  leadTime: string;
}

export function mapErpProductToProduct(record: ErpCatalogRecord): Product {
  const fallback = products.find((product) => product.slug === record.slug) ?? products[0];

  return {
    ...fallback,
    id: record.sku,
    slug: record.slug,
    name: record.name,
    shortName: record.name,
    excerpt: record.description,
    seoTitle: `${record.name}, stylo premium personnalisable`,
    seoDescription: record.description,
    collection: record.collection,
    basePrice: record.basePrice,
    leadTime: record.leadTime
  };
}

export function mapOrderToErpPayload(order: Order) {
  return {
    reference: order.reference,
    placedAt: order.createdAt,
    paymentStatus: order.status,
    customer: order.customer,
    totals: order.totals,
    lines: order.lines.map((line) => ({
      sku: line.productId,
      quantity: line.quantity,
      configuration: {
        productId: line.productId,
        variantColor: line.variantColor,
        engravingType: line.engravingType,
        engravingValue: line.engravingValue
      }
    }))
  };
}

export async function pushOrderToErp(order: Order) {
  const client = createErpClient();

  return client.post("/orders", mapOrderToErpPayload(order));
}
