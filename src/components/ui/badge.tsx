import * as React from "react";

import { cn } from "@/lib/utils/cn";

function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/62 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
