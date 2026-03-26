import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { SmartImage } from "@/components/media/smart-image";
import { craftMetrics } from "@/lib/data/editorial";
import { penAssets } from "@/lib/utils/assets";
import { buildMetadata } from "@/lib/utils/metadata";

export const metadata = buildMetadata({
  title: "Savoir-faire",
  description: "Usinage, finitions, contrôle et gravure : découvrez la méthode de fabrication premium de XRP by Croix Rousse Précision.",
  path: "/savoir-faire"
});

export default function CraftPage() {
  return (
    <div className="py-16 lg:py-24">
      <Container className="space-y-14">
        <SectionHeading
          eyebrow="Savoir-faire"
          title="Une culture de précision avant même la notion de luxe."
          description="Chaque pièce est pensée comme un objet d'usage long : tolérances contenues, raccords calmes, gravure alignée et contrôle atelier sans geste spectaculaire."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {craftMetrics.map((metric) => (
            <div key={metric.label} className="surface-panel p-6">
              <p className="font-display text-4xl tracking-display text-white">{metric.value}</p>
              <p className="mt-4 text-sm leading-7 text-white/58">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="surface-panel p-6 sm:p-8">
            <div className="relative aspect-[1.15/0.9] overflow-hidden rounded-[1.75rem] bg-white/5 p-4">
              <SmartImage
                src={penAssets.marketing.detailTip}
                alt="Détail usinage pointe"
                fallbackLabel="Pointe et usinage"
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
            </div>
          </div>

          <div className="grid gap-5">
            <div className="surface-panel p-8">
              <h2 className="font-display text-4xl tracking-display text-white">Usinage contrôlé</h2>
              <p className="mt-4 text-sm leading-7 text-white/58">
                Les volumes visibles sont simples à lire, mais demandent une vraie constance dans la transition entre pièces et traitements de surface.
              </p>
            </div>
            <div className="surface-panel p-8">
              <h2 className="font-display text-4xl tracking-display text-white">Finitions sans bruit</h2>
              <p className="mt-4 text-sm leading-7 text-white/58">
                Le rendu premium vient d’abord de la retenue : réflexion maîtrisée, relief discret, gravure intégrée au volume et non posée par-dessus.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
