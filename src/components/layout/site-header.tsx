import Link from "next/link";

import { Container } from "@/components/common/container";
import { CartIndicator } from "@/components/shop/cart-indicator";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-[rgba(7,8,12,0.58)] backdrop-blur-2xl">
      <Container className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex flex-col">
            <span className="text-[1.45rem] font-medium tracking-[-0.045em] text-white">{siteConfig.name}</span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-white/45">
              Precision writing instruments
            </span>
          </Link>
          <div className="lg:hidden">
            <CartIndicator />
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/58 lg:justify-center">
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href="/personnalisation" className={cn(buttonVariants({ variant: "metal", size: "sm" }), "ml-auto lg:ml-2")}>
            Configurer
          </Link>
        </nav>

        <div className="hidden lg:block">
          <CartIndicator />
        </div>
      </Container>
    </header>
  );
}
