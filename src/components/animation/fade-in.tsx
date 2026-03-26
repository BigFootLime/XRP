"use client";

import type { PropsWithChildren } from "react";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils/cn";

interface FadeInProps extends PropsWithChildren {
  className?: string;
  delay?: number;
}

export function FadeIn({ className, children, delay = 0 }: FadeInProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
