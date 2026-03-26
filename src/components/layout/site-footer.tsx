import Link from "next/link";

import { Container } from "@/components/common/container";
import { siteConfig } from "@/lib/constants/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#05070b] py-20">
      <Container className="grid gap-14 lg:grid-cols-[1.5fr_0.75fr_0.75fr]">
        <div className="space-y-7">
          <div>
            <p className="font-display text-[2rem] font-semibold tracking-[-0.05em] text-white">{siteConfig.name}</p>
            <p className="mt-4 max-w-xl text-[15px] leading-8 text-white/56">{siteConfig.description}</p>
          </div>
          <div className="inline-flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.2em] text-white/44">
            <span className="rounded-full bg-white/[0.05] px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">Paiement sécurisé</span>
            <span className="rounded-full bg-white/[0.05] px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">Fabrication de précision</span>
            <span className="rounded-full bg-white/[0.05] px-3 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">Conciergerie dédiée</span>
          </div>
          <div className="grid gap-2 text-[15px] text-white/58">
            <a href={`mailto:${siteConfig.email}`} className="transition hover:text-white">
              {siteConfig.email}
            </a>
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="transition hover:text-white">
              {siteConfig.phone}
            </a>
            <p>{siteConfig.address}</p>
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-white/40">Navigation</p>
          <div className="grid gap-3 text-[15px] text-white/58">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.24em] text-white/40">Expérience</p>
          <div className="grid gap-3 text-[15px] text-white/58">
            {siteConfig.footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
