import Link from "next/link";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { contactChannels } from "@/lib/data/editorial";
import { siteConfig } from "@/lib/constants/site";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Conciergerie, rendez-vous privés et projets corporate autour des stylos premium personnalisés XRP by Croix Rousse Précision.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-14">
        <SectionHeading
          eyebrow="Contact"
          title="Un point de contact direct, pensé pour des projets exigeants."
          description="Que ce soit pour une pièce personnelle, un cadeau de direction ou une série privée, la conciergerie XRP by Croix Rousse Précision accompagne le choix, la personnalisation et la planification."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {contactChannels.map((channel) => (
            <div key={channel.title} className="surface-panel p-6">
              <h2 className="font-display text-3xl tracking-display text-white">{channel.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/58">{channel.description}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="surface-panel p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">Coordonnées</p>
            <div className="mt-6 grid gap-4 text-sm text-white/62">
              <a href={`mailto:${siteConfig.email}`} className="transition hover:text-white">
                {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="transition hover:text-white">
                {siteConfig.phone}
              </a>
              <p>{siteConfig.address}</p>
            </div>
          </div>

          <div className="surface-panel p-8">
            <h2 className="font-display text-4xl tracking-display text-white">Besoin d’une série privée ou d’un accompagnement cadeau ?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58">
              Nous pouvons préparer une configuration sur mesure, cadrer une série d’entreprise ou organiser une présentation matière. Le projet front est déjà structuré pour brancher ensuite CRM, ERP et paiement réel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`mailto:${siteConfig.email}`} className={buttonVariants({ variant: "metal", size: "lg" })}>
                Envoyer un email
              </Link>
              <Link href="/personnalisation" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Ouvrir le configurateur
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
