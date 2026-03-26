import { Eyebrow } from "@/components/common/eyebrow";
import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-5", align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? <Eyebrow className={align === "center" ? "justify-center" : undefined}>{eyebrow}</Eyebrow> : null}
      <div className="space-y-5">
        <h2 className="font-display text-[clamp(2.9rem,5vw,4.9rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-white">
          {title}
        </h2>
        <p className="max-w-2xl text-[1rem] leading-8 text-white/62 sm:text-[1.08rem]">{description}</p>
      </div>
    </div>
  );
}
