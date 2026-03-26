import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/constants/site";
import { listProducts } from "@/lib/services/catalog-service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await listProducts();
  const staticRoutes = ["", "/boutique", "/personnalisation", "/savoir-faire", "/atelier", "/contact"];

  return [
    ...staticRoutes.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7
    })),
    ...products.map((product) => ({
      url: `${siteConfig.url}/produit/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8
    }))
  ];
}
