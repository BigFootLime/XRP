import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { CheckoutClient } from "@/components/shop/checkout-client";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Checkout",
  description: "Tunnel d'achat premium prêt pour Stripe avec validation serveur et structure compatible ERP.",
  path: "/checkout"
});

export default function CheckoutPage() {
  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Checkout"
          title="Une finalisation propre, prête pour Stripe et pour la suite métier."
          description="Les lignes panier sont recalculées côté serveur avant la création de session, afin de préparer un tunnel d'achat crédible et facilement industrialisable."
        />
        <CheckoutClient />
      </Container>
    </div>
  );
}
