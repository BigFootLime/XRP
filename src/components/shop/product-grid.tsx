import type { Product } from "@/lib/types";

import { ProductCard } from "@/components/shop/product-card";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} delay={index * 0.08} />
      ))}
    </div>
  );
}
