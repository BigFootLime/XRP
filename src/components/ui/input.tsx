import * as React from "react";

import { cn } from "@/lib/utils/cn";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
        <input
          ref={ref}
          className={cn(
            "flex h-14 w-full rounded-[var(--radius-sm)] border border-transparent bg-white/[0.06] px-5 text-[15px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] placeholder:text-white/34 transition-[background-color,box-shadow] duration-200 focus-visible:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metal-warm/55 focus-visible:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),0_0_0_6px_rgba(215,201,182,0.08)] disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
