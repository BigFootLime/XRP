import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { CartPageClient } from "@/components/shop/cart-page-client";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Panier",
  description: "Vérifiez vos configurations de stylos premium, quantités et total avant de finaliser l'achat.",
  path: "/panier"
});

export default function CartPage() {
  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Panier"
          title="Vos configurations, prêtes pour la validation finale."
          description="Le panier conserve la couleur, le type de gravure et la valeur saisie pour chaque ligne afin de préparer un checkout propre et transmissible au backend métier."
        />
        <CartPageClient />
      </Container>
    </div>
  );
}
