import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ProductConfigurator } from "@/components/shop/product-configurator";
import { personalizationBenefits } from "@/lib/data/editorial";
import { getFeaturedProduct } from "@/lib/services/catalog-service";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Personnalisation",
  description: "Configurez votre stylo premium : couleur, gravure et aperçu direct, dans un flux prêt pour le panier et le checkout.",
  path: "/personnalisation"
});

export default async function PersonalisationPage() {
  const featuredProduct = await getFeaturedProduct();

  if (!featuredProduct) {
    return null;
  }

  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-14">
        <SectionHeading
          eyebrow="Studio de personnalisation"
          title="Un configurateur volontairement essentiel, pensé pour aller vite sans perdre en justesse."
          description="Choisissez la finition, ajoutez une gravure puis validez. La configuration suit chaque ligne panier avec un schéma prêt pour le checkout, l'ERP et la fabrication atelier."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {personalizationBenefits.map((benefit) => (
            <div key={benefit.title} className="surface-panel p-6">
              <h2 className="font-display text-3xl tracking-display text-white">{benefit.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/58">{benefit.description}</p>
            </div>
          ))}
        </div>

        <ProductConfigurator product={featuredProduct} />
      </Container>
    </div>
  );
}
