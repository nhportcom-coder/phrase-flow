"use client";

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("glass-card rounded-3xl", className)}
      {...props}
    >
      {children}
    </div>
  );
}
