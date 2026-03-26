import { cn } from "@/lib/utils/cn";

interface EyebrowProps {
  children: string;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <div className={cn("inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-metal-warm", className)}>
      <span className="h-px w-10 bg-metal-warm/60" />
      <span>{children}</span>
    </div>
  );
}
