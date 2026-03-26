import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ProductConfigurator } from "@/components/shop/product-configurator";
import { ProductGrid } from "@/components/shop/product-grid";
import { getFeaturedProduct, listProducts } from "@/lib/services/catalog-service";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Boutique",
  description: "Découvrez les collections XRP by Croix Rousse Précision et configurez votre stylo premium directement depuis la boutique.",
  path: "/boutique"
});

export const revalidate = 3600;

export default async function BoutiquePage() {
  const featuredProduct = await getFeaturedProduct();
  const products = await listProducts();

  if (!featuredProduct) {
    return null;
  }

  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-14">
        <SectionHeading
          eyebrow="Boutique"
          title="Une collection courte, pensée comme une gamme d'instruments et non comme un catalogue massif."
          description="Le listing reste volontairement resserré : mieux éditer, mieux personnaliser, mieux livrer. Le configurateur compact ci-dessous permet de démarrer immédiatement avec la pièce signature."
        />

        <ProductConfigurator product={featuredProduct} compact />

        <ProductGrid products={products} />
      </Container>
    </div>
  );
}
