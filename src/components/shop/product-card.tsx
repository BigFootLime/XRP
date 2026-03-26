import Link from "next/link";

import { FadeIn } from "@/components/animation/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { SmartImage } from "@/components/media/smart-image";
import { formatPrice } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";
import { getProductColorOption } from "@/lib/services/pricing";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  delay?: number;
}

export function ProductCard({ product, delay = 0 }: ProductCardProps) {
  const defaultColor = getProductColorOption(product, product.defaultColor);

  return (
    <FadeIn delay={delay}>
      <Card className="group h-full overflow-hidden p-0 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
        <CardContent className="flex h-full flex-col">
          <div className="relative aspect-[1.08/1] overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_50%_18%,rgba(215,201,182,0.18),transparent_26%),linear-gradient(180deg,rgba(20,23,28,0.9),rgba(9,11,15,0.82))] p-8">
            <SmartImage
              src={defaultColor.assetPath}
              alt={product.name}
              fallbackLabel={product.name}
              sizes="(min-width: 1024px) 33vw, 100vw"
              imageClassName="object-contain transition duration-500 group-hover:scale-[1.06] group-hover:translate-y-[-4px]"
            />
          </div>

          <div className="flex flex-1 flex-col gap-7 p-7">
            <div className="space-y-5">
              <Badge className="w-fit">{product.collection}</Badge>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-[2rem] font-semibold tracking-[-0.05em] text-white">{product.name}</h3>
                  <span className="text-[13px] uppercase tracking-[0.16em] text-metal-warm">
                    {formatPrice(product.basePrice)}
                  </span>
                </div>
                <p className="text-[15px] leading-7 text-white/58">{product.excerpt}</p>
              </div>
            </div>

            <div className="grid gap-3 text-[15px] text-white/52">
              {product.features.slice(0, 3).map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-metal-warm/80" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <Link href={`/produit/${product.slug}`} className={buttonVariants({ variant: "default" })}>
                Voir le produit
              </Link>
              <Link
                href="/personnalisation"
                className={cn(buttonVariants({ variant: "secondary" }), "border-white/12")}
              >
                Personnaliser
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
