import Link from "next/link";

import { Container } from "@/components/common/container";
import { buttonVariants } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="py-24">
      <Container className="space-y-6 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-white/40">Produit introuvable</p>
        <h1 className="font-display text-5xl tracking-display text-white">Cette pièce n’est plus disponible.</h1>
        <p className="mx-auto max-w-xl text-sm leading-7 text-white/58">
          Explorez la boutique pour découvrir les modèles encore proposés et leurs finitions personnalisables.
        </p>
        <div className="flex justify-center">
          <Link href="/boutique" className={buttonVariants({ variant: "metal", size: "lg" })}>
            Retour à la boutique
          </Link>
        </div>
      </Container>
    </div>
  );
}
