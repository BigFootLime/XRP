import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { SmartImage } from "@/components/media/smart-image";
import { atelierTimeline } from "@/lib/data/editorial";
import { penAssets } from "@/lib/utils/assets";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Atelier",
  description: "Entrez dans l'atelier XRP by Croix Rousse Précision : séquence de fabrication, personnalisation et validation finale des stylos premium.",
  path: "/atelier"
});

export default function AtelierPage() {
  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-14">
        <SectionHeading
          eyebrow="Atelier"
          title="Un flux court, lisible, pensé pour garder la main sur chaque détail utile."
          description="L'atelier réunit usinage, personnalisation et validation dans une chaîne resserrée. Le produit ne sort jamais d'un flux anonyme avant son contrôle final."
        />

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="surface-panel p-6 sm:p-8">
            <div className="relative aspect-[0.95/1] overflow-hidden rounded-[1.75rem] bg-white/5 p-4">
              <SmartImage
                src={penAssets.marketing.hero}
                alt="Visuel atelier pen hero"
                fallbackLabel="Visuel atelier"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>

          <div className="grid gap-5">
            {atelierTimeline.map((item) => (
              <div key={item.title} className="surface-panel p-8">
                <h2 className="font-display text-4xl tracking-display text-white">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-white/58">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
