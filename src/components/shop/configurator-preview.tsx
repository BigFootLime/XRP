"use client";

import { motion, useReducedMotion } from "motion/react";

import { SmartImage } from "@/components/media/smart-image";
import type { EngravingType } from "@/lib/types";

interface ConfiguratorPreviewProps {
  src: string;
  productName: string;
  textTone: "light" | "dark";
  engravingType: EngravingType;
  engravingValue: string | null;
}

export function ConfiguratorPreview({
  src,
  productName,
  textTone,
  engravingType,
  engravingValue
}: ConfiguratorPreviewProps) {
  const hasEngraving = Boolean(engravingType && engravingValue);
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative aspect-[16/7] overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_50%_22%,rgba(215,201,182,0.18),transparent_28%),linear-gradient(180deg,rgba(18,20,26,0.82),rgba(9,11,15,0.74))] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.24)]">
      <motion.div
        key={src}
        initial={reduceMotion ? false : { opacity: 0.5, scale: 0.985, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        <SmartImage
          src={src}
          alt={productName}
          fallbackLabel={`${productName} preview`}
          sizes="(min-width: 1024px) 42vw, 100vw"
          imageClassName="object-contain transition-transform duration-300"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={`absolute left-[42%] top-[50%] -translate-y-1/2 rotate-[-6deg] text-sm uppercase tracking-[0.22em] ${
            textTone === "light" ? "text-white/75" : "text-black/55"
          }`}
        >
          {hasEngraving ? engravingValue : "Zone de gravure"}
        </motion.div>
      </div>
    </div>
  );
}
