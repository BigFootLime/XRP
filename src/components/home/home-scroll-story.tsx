"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Container } from "@/components/common/container";
import { SmartImage } from "@/components/media/smart-image";
import { technicalCallouts } from "@/lib/data/editorial";
import { penAssets } from "@/lib/utils/assets";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

const detailCards = [
  {
    asset: penAssets.marketing.detailTip,
    title: "Pointe calibrée",
    copy: "Progression régulière, lecture nette et stabilité dès le premier contact."
  },
  {
    asset: penAssets.marketing.detailBody,
    title: "Zone de gravure",
    copy: "Une surface pensée pour accueillir une signature courte sans rompre la ligne du corps."
  }
] as const;

export function HomeScrollStory() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const showDesktopStory = !reduceMotion;

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current || !pinRef.current) {
      return;
    }

    const context = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const root = sectionRef.current;
        const pen = root?.querySelector<HTMLElement>("[data-pen]");
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
        const callouts = gsap.utils.toArray<HTMLElement>("[data-callout]");
        const details = gsap.utils.toArray<HTMLElement>("[data-detail]");
        const halo = root?.querySelector<HTMLElement>("[data-halo]");

        if (!root || !pen) {
          return;
        }

        gsap.set(steps, { autoAlpha: 0, y: 36 });
        gsap.set(callouts, { autoAlpha: 0, y: 30 });
        gsap.set(details, { autoAlpha: 0, y: 36, scale: 0.94 });

        if (halo) {
          gsap.set(halo, { opacity: 0.16, scale: 0.82 });
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=2400",
            scrub: 1,
            pin: pinRef.current
          }
        });

        timeline.fromTo(
          pen,
          { autoAlpha: 0.18, scale: 0.78, y: -120, rotation: -8 },
          { autoAlpha: 1, scale: 0.96, y: -20, rotation: -6, ease: "none", duration: 0.8 }
        );

        timeline.fromTo(
          steps,
          { autoAlpha: 0, y: 36 },
          { autoAlpha: 1, y: 0, stagger: 0.12, ease: "none", duration: 0.26 },
          0.06
        );

        if (halo) {
          timeline.to(
            halo,
            { opacity: 0.28, scale: 1.06, ease: "none", duration: 0.8 },
            0
          );
        }

        timeline.to(
          pen,
          { scale: 1.08, y: 70, rotation: -5, ease: "none", duration: 0.82 },
          0.34
        );

        timeline.fromTo(
          callouts[0],
          { autoAlpha: 0, y: 24, x: 20 },
          { autoAlpha: 1, y: 0, x: 0, ease: "none", duration: 0.22 },
          0.46
        );

        timeline.fromTo(
          callouts[1],
          { autoAlpha: 0, y: 24, x: -20 },
          { autoAlpha: 1, y: 0, x: 0, ease: "none", duration: 0.22 },
          0.58
        );

        timeline.to(
          pen,
          { scale: 1.18, y: 185, rotation: -2, ease: "none", duration: 0.96 },
          0.62
        );

        timeline.fromTo(
          callouts[2],
          { autoAlpha: 0, y: 24, x: 20 },
          { autoAlpha: 1, y: 0, x: 0, ease: "none", duration: 0.22 },
          0.76
        );

        timeline.fromTo(
          details,
          { autoAlpha: 0, y: 36, scale: 0.94 },
          { autoAlpha: 1, y: 0, scale: 1, stagger: 0.18, ease: "none", duration: 0.24 },
          0.82
        );
      });

      return () => mm.revert();
    }, sectionRef);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <>
      <section className={cn("relative py-10 lg:hidden", reduceMotion && "lg:block")}> 
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs uppercase tracking-[0.28em] text-metal-warm">Révélation produit</p>
            <h2 className="font-display text-[clamp(2.8rem,9vw,4.8rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-white">
              Une montée en tension autour d’un seul objet.
            </h2>
            <p className="max-w-xl text-[15px] leading-8 text-white/58 sm:text-base">
              La silhouette, les zones techniques et la gravure apparaissent dans un récit plus direct,
              pensé pour le mobile et les environnements à mouvement réduit.
            </p>
          </div>

          <div className="relative aspect-[1.08/1.18] overflow-hidden rounded-[var(--radius-lg)] bg-[radial-gradient(circle_at_58%_26%,rgba(215,201,182,0.16),transparent_28%),linear-gradient(180deg,rgba(16,18,24,0.84),rgba(9,11,15,0.72))] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_26%,rgba(215,201,182,0.14),transparent_24%)]" />
            <div className="absolute inset-x-0 top-[4%] h-[74%]">
              <SmartImage
                src={penAssets.marketing.side}
                fallbackSrc={penAssets.marketing.hero}
                alt="Vue produit du stylo XRP"
                fallbackLabel="Vue produit immersive"
                sizes="100vw"
                imageClassName="object-contain object-center drop-shadow-[0_50px_90px_rgba(0,0,0,0.42)]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {technicalCallouts.map((callout) => (
              <div key={callout.title} className="rounded-[var(--radius)] bg-white/[0.04] p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                <div className="mb-3 h-px w-14 bg-metal-warm/55" />
                <p className="text-xs uppercase tracking-[0.22em] text-metal-warm">{callout.title}</p>
                <p className="mt-3 text-sm leading-6 text-white/58">{callout.copy}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {detailCards.map((item) => (
              <div key={item.title} className="grid gap-4 rounded-[var(--radius)] bg-white/[0.04] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] sm:grid-cols-[0.38fr_0.62fr]">
                <div className="relative aspect-[1.08/0.82] overflow-hidden rounded-[var(--radius-sm)] bg-white/5 p-3">
                  <SmartImage
                    src={item.asset}
                    fallbackSrc={penAssets.marketing.hero}
                    alt={item.title}
                    fallbackLabel={item.title}
                    sizes="100vw"
                    imageClassName="object-contain scale-[1.08]"
                  />
                </div>
                <div className="space-y-2 self-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-metal-warm">{item.title}</p>
                  <p className="text-sm leading-6 text-white/58">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {showDesktopStory ? (
        <section ref={sectionRef} className="relative hidden min-h-[300vh] py-6 lg:block lg:py-10">
          <div ref={pinRef} className="sticky top-[4.5rem] h-[calc(100vh-4.5rem)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_30%,rgba(215,201,182,0.13),transparent_24%),linear-gradient(180deg,rgba(10,12,16,0.08),transparent_24%)]" />

        <Container className="relative h-full max-w-[1720px] px-6 sm:px-8 lg:px-10">
          <div
            data-halo
            className="absolute left-[62%] top-[14%] h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(215,201,182,0.22),transparent_68%)] blur-3xl"
          />

          <div className="relative z-20 max-w-[34rem] pt-10 sm:pt-14 lg:pt-16">
            <motion.p data-step className="text-xs uppercase tracking-[0.28em] text-metal-warm">
              Révélation produit
            </motion.p>
            <motion.h2 data-step className="mt-4 max-w-[8.4ch] font-display text-[clamp(3.6rem,7vw,7.3rem)] leading-[0.87] tracking-[-0.06em] text-white">
              Une montée en tension autour d’un seul objet.
            </motion.h2>
            <motion.p data-step className="mt-5 max-w-xl text-base leading-8 text-white/58 sm:text-lg">
              Le scroll révèle la silhouette entière, la fait descendre, la fait grandir puis laisse
              les annotations apparaître une à une autour de la pièce.
            </motion.p>
          </div>

          <div className="pointer-events-none absolute inset-0 z-10">
            <div
              data-pen
              className="absolute left-1/2 top-[7%] h-[82vh] w-[min(98vw,1700px)] -translate-x-1/2 sm:top-[5%] lg:left-[59%] lg:h-[88vh]"
            >
              <SmartImage
                src={penAssets.marketing.side}
                fallbackSrc={penAssets.marketing.hero}
                alt="Vue produit du stylo XRP"
                fallbackLabel="Vue produit immersive"
                sizes="100vw"
                imageClassName="object-contain object-center drop-shadow-[0_70px_110px_rgba(0,0,0,0.42)]"
              />
            </div>
          </div>

          {technicalCallouts.map((callout, index) => (
            <div
              key={callout.title}
              data-callout
              className={`absolute z-20 max-w-[240px] p-2 ${
                index === 0
                  ? "right-[6%] top-[24%]"
                  : index === 1
                    ? "left-[4%] bottom-[18%]"
                    : "right-[12%] top-[58%]"
              }`}
            >
              <div className="mb-3 h-px w-14 bg-metal-warm/55" />
              <p className="text-xs uppercase tracking-[0.22em] text-metal-warm">{callout.title}</p>
              <p className="mt-3 text-sm leading-6 text-white/58">{callout.copy}</p>
            </div>
          ))}

          <div className="absolute bottom-[6%] right-[4%] z-20 grid w-full max-w-[460px] gap-3 lg:w-[30%]">
            {detailCards.map((item) => (
              <div
                key={item.title}
                data-detail
                className="grid gap-4 rounded-[1.4rem] bg-[rgba(9,11,15,0.44)] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-md lg:grid-cols-[0.4fr_0.6fr]"
              >
                <div className="relative aspect-[1.08/0.82] overflow-hidden rounded-[1.15rem] bg-white/5 p-3">
                  <SmartImage
                    src={item.asset}
                    fallbackSrc={penAssets.marketing.hero}
                    alt={item.title}
                    fallbackLabel={item.title}
                    sizes="(min-width: 1024px) 18vw, 100vw"
                    imageClassName="object-contain scale-[1.1]"
                  />
                </div>
                <div className="space-y-2 self-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-metal-warm">{item.title}</p>
                  <p className="text-sm leading-6 text-white/58">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
          </Container>
        </div>
      </section>
      ) : null}
    </>
  );
}
