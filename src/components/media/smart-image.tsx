"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils/cn";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  fallbackLabel?: string;
  fallbackSrc?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}

export function SmartImage({
  src,
  alt,
  className,
  imageClassName,
  sizes,
  priority,
  fallbackLabel,
  fallbackSrc,
  fill = true,
  width = 1600,
  height = 900
}: SmartImageProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setHasError(false);
  }, [src]);

  if (!activeSrc || hasError) {
    return (
      <div
        className={cn(
          "relative isolate h-full w-full overflow-hidden rounded-[inherit] border border-dashed border-white/15 bg-[radial-gradient(circle_at_top,rgba(215,201,182,0.18),transparent_42%),linear-gradient(180deg,rgba(28,31,38,0.88),rgba(12,14,18,0.92))]",
          className
        )}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent,rgba(255,255,255,0.05),transparent)]" />
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <div className="space-y-2">
            <p className="font-display text-2xl tracking-display text-white/90">Asset en attente</p>
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">
              {fallbackLabel ?? alt}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden rounded-[inherit]", className)}>
      {fill ? (
        <Image
          src={activeSrc}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-contain", imageClassName)}
          onError={() => {
            if (fallbackSrc && activeSrc !== fallbackSrc) {
              setActiveSrc(fallbackSrc);
              return;
            }

            setHasError(true);
          }}
        />
      ) : (
        <Image
          src={activeSrc}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={cn("object-contain", imageClassName)}
          onError={() => {
            if (fallbackSrc && activeSrc !== fallbackSrc) {
              setActiveSrc(fallbackSrc);
              return;
            }

            setHasError(true);
          }}
        />
      )}
    </div>
  );
}
