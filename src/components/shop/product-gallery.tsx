import { SmartImage } from "@/components/media/smart-image";
import type { Product } from "@/lib/types";

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative aspect-[1.05/1] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(215,201,182,0.18),transparent_42%),linear-gradient(180deg,rgba(19,22,28,0.92),rgba(9,11,15,0.95))] p-8 shadow-panel">
        <SmartImage
          src={product.heroAsset}
          alt={product.name}
          priority
          fallbackLabel={`${product.name} hero`}
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
      </div>
      <div className="grid gap-5">
        <div className="relative aspect-[1.12/0.88] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(20,22,27,0.92),rgba(9,11,15,0.88))] p-6">
          <SmartImage
            src={product.detailAssets[0]}
            alt={`${product.name} détail pointe`}
            fallbackLabel="Pointe de précision"
            sizes="(min-width: 1024px) 24vw, 100vw"
          />
        </div>
        <div className="relative aspect-[1.12/0.88] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(20,22,27,0.92),rgba(9,11,15,0.88))] p-6">
          <SmartImage
            src={product.detailAssets[1]}
            alt={`${product.name} détail corps`}
            fallbackLabel="Zone de gravure"
            sizes="(min-width: 1024px) 24vw, 100vw"
          />
        </div>
      </div>
    </div>
  );
}
