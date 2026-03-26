import "server-only";

import { env } from "@/lib/env";
import { createErpClient } from "@/lib/api/erp-client";
import { products } from "@/lib/data/products";
import { mapErpProductToProduct, type ErpCatalogRecord } from "@/lib/services/erp-adapter";
import type { Product } from "@/lib/types";

async function listMockProducts() {
  return products;
}

async function listErpProducts() {
  const client = createErpClient();
  const records = await client.get<ErpCatalogRecord[]>("/catalog");

  return records.map(mapErpProductToProduct);
}

export async function listProducts(): Promise<Product[]> {
  if (env.COMMERCE_DATA_SOURCE === "erp" && env.ERP_API_URL) {
    try {
      return await listErpProducts();
    } catch {
      return listMockProducts();
    }
  }

  return listMockProducts();
}

export async function getFeaturedProducts(limit = 3) {
  const catalog = await listProducts();

  return catalog.slice(0, limit);
}

export async function getFeaturedProduct() {
  const catalog = await listProducts();

  return catalog[0] ?? null;
}

export async function getProductBySlug(slug: string) {
  const catalog = await listProducts();

  return catalog.find((product) => product.slug === slug) ?? null;
}

export async function getProductById(productId: string) {
  const catalog = await listProducts();

  return catalog.find((product) => product.id === productId) ?? null;
}
