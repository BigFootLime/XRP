import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { buttonVariants } from "@/components/ui/button";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Merci",
    description: "Confirmation de commande et prochaine étape atelier après le paiement ou la simulation de paiement.",
    path: "/merci"
  }),
  robots: {
    index: false,
    follow: false
  }
};

interface ThankYouPageProps {
  searchParams: Promise<{ order?: string; mode?: string; session_id?: string }>;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const params = await searchParams;
  const orderReference = params.order ?? "XRP-000000-0000";
  const isMock = params.mode === "mock";

  return (
    <div className="py-24">
      <Container className="max-w-4xl space-y-8 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-white/40">Confirmation</p>
        <h1 className="font-display text-5xl tracking-display text-white sm:text-6xl">
          Votre pièce entre maintenant dans le flux atelier.
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
          Référence de commande: <span className="text-white">{orderReference}</span>. {isMock ? "Le paiement a été simulé car les clés Stripe ne sont pas encore renseignées." : "La commande sera confirmée côté paiement puis synchronisée avec le backend métier."}
        </p>

        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(20,22,27,0.92),rgba(9,11,15,0.88))] p-8 text-left shadow-panel md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Étape 01</p>
            <p className="mt-3 text-sm leading-7 text-white/58">Validation paiement ou webhook Stripe selon l’environnement.</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Étape 02</p>
            <p className="mt-3 text-sm leading-7 text-white/58">Transmission de la configuration au backend ERP via la couche d’adaptation.</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Étape 03</p>
            <p className="mt-3 text-sm leading-7 text-white/58">Préparation, gravure, contrôle final et expédition suivie.</p>
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <Link href="/boutique" className={buttonVariants({ variant: "metal", size: "lg" })}>
            Retour à la boutique
          </Link>
          <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Contacter la conciergerie
          </Link>
        </div>
      </Container>
    </div>
  );
}
