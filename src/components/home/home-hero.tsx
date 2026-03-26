import Link from "next/link";

import { FadeIn } from "@/components/animation/fade-in";
import { Container } from "@/components/common/container";
import { Eyebrow } from "@/components/common/eyebrow";
import { SmartImage } from "@/components/media/smart-image";
import { buttonVariants } from "@/components/ui/button";
import { craftMetrics } from "@/lib/data/editorial";
import { penAssets } from "@/lib/utils/assets";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden pt-8 lg:pt-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_34%,rgba(215,201,182,0.16),transparent_22%),radial-gradient(circle_at_52%_50%,rgba(255,255,255,0.04),transparent_24%)]" />
      <Container className="grid min-h-[calc(100vh-5rem)] max-w-[1680px] items-center gap-12 lg:grid-cols-[0.74fr_1.26fr] lg:gap-4 lg:px-10">
        <div className="relative z-20 space-y-10 pb-10 lg:pb-16">
          <FadeIn>
            <Eyebrow>Stylo de précision personnalisable</Eyebrow>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="space-y-7">
              <h1 className="max-w-[9.2ch] font-display text-[clamp(4.5rem,8vw,8.6rem)] leading-[0.86] tracking-[-0.06em] text-white">
                Le luxe de la précision, révélé dans un seul geste.
              </h1>
              <p className="max-w-[34rem] text-[1.05rem] leading-8 text-white/62 sm:text-[1.12rem]">
                XRP by Croix Rousse Précision compose une ligne de stylos premium où l’usinage de
                précision, les finitions sobres et la personnalisation s’alignent pour créer un objet
                de signature à la fois technique, calme et immédiatement désirable.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.16}>
            <div className="flex flex-wrap gap-4">
              <Link href="/boutique" className={buttonVariants({ variant: "metal", size: "lg" })}>
                Découvrir la boutique
              </Link>
              <Link href="/personnalisation" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Ouvrir le configurateur
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.24}>
            <div className="grid gap-6 border-t border-white/8 pt-8 sm:grid-cols-2 xl:grid-cols-4">
              {craftMetrics.map((metric) => (
                <div key={metric.label} className="space-y-3">
                  <p className="font-display text-[2.2rem] leading-none tracking-[-0.04em] text-white">
                    {metric.value}
                  </p>
                  <p className="max-w-[13rem] text-sm leading-6 text-white/48">{metric.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.12} className="relative h-[56vh] min-h-[460px] sm:h-[62vh] lg:h-[82vh]">
          <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_58%_42%,rgba(255,255,255,0.06),transparent_28%),radial-gradient(circle_at_58%_38%,rgba(215,201,182,0.2),transparent_34%)] blur-2xl" />
          <div className="absolute inset-y-[2%] left-[10%] right-[2%] rounded-[3rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.035),transparent_38%),radial-gradient(circle_at_50%_40%,rgba(215,201,182,0.14),transparent_34%)]" />
          <div className="absolute inset-0">
            <SmartImage
              src={penAssets.marketing.hero}
              alt="Stylo premium XRP"
              priority
              fallbackLabel="Visuel hero"
              sizes="(min-width: 1024px) 52vw, 100vw"
              imageClassName="object-contain scale-[1.08] translate-x-[3%] translate-y-[2%] drop-shadow-[0_50px_90px_rgba(0,0,0,0.46)] sm:scale-[1.14] lg:scale-[1.24]"
            />
          </div>
          <div className="absolute bottom-[10%] left-[8%] rounded-full bg-[rgba(7,9,12,0.4)] px-4 py-3 text-[11px] uppercase tracking-[0.24em] text-white/58 backdrop-blur-md">
            Gravure precise • finitions satinées • contrôle atelier
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
