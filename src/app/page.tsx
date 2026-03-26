import Link from "next/link";

import { FadeIn } from "@/components/animation/fade-in";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { HomeHero } from "@/components/home/home-hero";
import { HomeScrollStory } from "@/components/home/home-scroll-story";
import { SmartImage } from "@/components/media/smart-image";
import { ProductConfigurator } from "@/components/shop/product-configurator";
import { ProductGrid } from "@/components/shop/product-grid";
import { buttonVariants } from "@/components/ui/button";
import { reassuranceItems, personalizationBenefits } from "@/lib/data/editorial";
import { getFeaturedProduct, getFeaturedProducts } from "@/lib/services/catalog-service";
import { buildMetadata } from "@/lib/utils/metadata";
import { penAssets } from "@/lib/utils/assets";
import { cn } from "@/lib/utils/cn";

export const metadata = buildMetadata({
  title: "Stylos de précision personnalisés",
  description:
    "Homepage immersive d'une marque de stylos premium personnalisables, entre savoir-faire mécanique, personnalisation et e-commerce haut de gamme.",
  path: "/"
});

export default async function HomePage() {
  const featuredProduct = await getFeaturedProduct();
  const products = await getFeaturedProducts(3);

  if (!featuredProduct) {
    return null;
  }

  return (
    <>
      <HomeHero />
      <HomeScrollStory />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="Savoir-faire"
              title="Le luxe ici se lit dans la retenue des détails."
              description="Pas de surcharge. Pas d'effet décoratif. Seulement la continuité des lignes, la justesse des raccords et une finition qui laisse voir la maîtrise sans jamais forcer le trait."
            />
          </FadeIn>

          <div className="grid gap-5 sm:grid-cols-2">
            {[penAssets.marketing.detailTip, penAssets.marketing.detailBody].map((asset, index) => (
              <FadeIn key={asset} delay={index * 0.08}>
                <div className="relative aspect-[1.04/1] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(20,22,27,0.92),rgba(9,11,15,0.88))] p-6 shadow-panel">
                  <SmartImage
                    src={asset}
                    alt={index === 0 ? "Détail de pointe usinée" : "Détail de zone de gravure"}
                    fallbackLabel={index === 0 ? "Pointe usinée" : "Corps gravure"}
                    sizes="(min-width: 1024px) 26vw, 100vw"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Personnalisation"
            title="Choisir une finition. Ajouter une signature. Rien de plus, rien de moins."
            description="Le configurateur reste volontairement simple : trois teintes, une gravure courte, un aperçu propre et une transmission de configuration prête pour le panier, le checkout et le backend métier."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {personalizationBenefits.map((benefit, index) => (
              <FadeIn key={benefit.title} delay={index * 0.08}>
                <div className="surface-panel p-6">
                  <h3 className="font-display text-3xl tracking-display text-white">{benefit.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/58">{benefit.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <ProductConfigurator product={featuredProduct} compact />
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Boutique"
              title="Des collections conçues pour durer, signer, transmettre."
              description="Chaque pièce garde la même base d'exigence : volumes sobres, équilibrage stable, personnalisation maîtrisée et parcours d'achat pensé pour la conversion propre."
            />
            <Link href="/boutique" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-fit")}>
              Voir toute la boutique
            </Link>
          </div>

          <ProductGrid products={products} />
        </Container>
      </section>

      <section className="pb-24 pt-20 lg:pb-28 lg:pt-24">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Réassurance"
            title="Une architecture sérieuse derrière un geste visuellement calme."
            description="Panier persistant, validation serveur, préparation Stripe, couche ERP dédiée, métadonnées propres et surfaces client limitées aux zones réellement interactives."
          />

          <div className="grid gap-5 lg:grid-cols-4">
            {reassuranceItems.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08}>
                <div className="surface-panel h-full p-6">
                  <h3 className="font-display text-3xl tracking-display text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/58">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
