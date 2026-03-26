import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] text-sm font-medium tracking-[-0.01em] transition-[transform,box-shadow,background-color,color,border-color,opacity,filter] duration-200 ease-out will-change-transform hover:scale-[1.01] active:scale-[0.99] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/80 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-white text-black shadow-[0_12px_30px_rgba(255,255,255,0.08)] hover:bg-[#f4efe6] hover:shadow-[0_18px_34px_rgba(255,255,255,0.1)]",
        secondary:
          "bg-white/[0.06] text-white/88 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_12px_30px_rgba(0,0,0,0.16)] hover:bg-white/[0.1] hover:text-white",
        ghost: "text-foreground/74 hover:bg-white/[0.06] hover:text-foreground",
        outline:
          "bg-transparent text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] hover:bg-white/[0.05] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]",
        metal:
          "bg-[linear-gradient(135deg,rgba(247,235,196,0.98),rgba(215,190,132,0.95))] text-[#16120d] shadow-[0_18px_44px_rgba(181,148,82,0.22)] hover:shadow-[0_24px_52px_rgba(181,148,82,0.28)] hover:brightness-[1.03]"
      },
      size: {
        default: "h-12 px-5",
        sm: "h-10 px-4 text-[13px]",
        lg: "h-14 px-7 text-[15px]"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
