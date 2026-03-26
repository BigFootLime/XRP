import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils/cn";

interface ContainerProps extends PropsWithChildren {
  className?: string;
}

export function Container({ className, children }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}
