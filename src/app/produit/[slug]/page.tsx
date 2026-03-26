import { notFound } from "next/navigation";

import { Container } from "@/components/common/container";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductConfigurator } from "@/components/shop/product-configurator";
import { ProductGallery } from "@/components/shop/product-gallery";
import { Badge } from "@/components/ui/badge";
import { getProductBySlug, listProducts } from "@/lib/services/catalog-service";
import { formatPrice } from "@/lib/utils/currency";
import { buildMetadata } from "@/lib/utils/metadata";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/utils/structured-data";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const products = await listProducts();

  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return buildMetadata({
      title: "Produit introuvable",
      description: "La fiche produit demandée n'est plus disponible.",
      path: `/produit/${slug}`
    });
  }

  return buildMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/produit/${slug}`
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="py-16 lg:py-24">
      <JsonLd data={buildProductJsonLd(product)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Boutique", path: "/boutique" },
          { name: product.name, path: `/produit/${product.slug}` }
        ])}
      />

      <Container className="space-y-14">
        <div className="space-y-5">
          <Badge>{product.collection}</Badge>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-4">
              <h1 className="font-display text-5xl tracking-display text-white sm:text-6xl">{product.name}</h1>
              <p className="max-w-3xl text-base leading-8 text-white/62 sm:text-lg">{product.tagline}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">À partir de</p>
              <p className="mt-2 text-3xl text-metal-warm">{formatPrice(product.basePrice)}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <ProductGallery product={product} />
          <ProductConfigurator product={product} />
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr]">
          <div className="surface-panel p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">Highlights</p>
            <div className="mt-6 grid gap-6">
              {product.highlights.map((highlight) => (
                <div key={highlight.title} className="space-y-2">
                  <h2 className="font-display text-3xl tracking-display text-white">{highlight.title}</h2>
                  <p className="text-sm leading-7 text-white/58">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="surface-panel p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-white/40">Spécifications</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="rounded-[1.4rem] border border-white/8 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/40">{spec.label}</p>
                    <p className="mt-3 text-base text-white">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-panel p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-white/40">Atelier</p>
              <div className="mt-6 grid gap-3 text-sm text-white/58">
                {product.craftsmanship.map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-metal-warm" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
