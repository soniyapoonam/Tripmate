import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/utils/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glass?: boolean;
  hoverable?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingStyles = {
  none: "p-0",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
} as const;

export function Card({
  className,
  children,
  glass = false,
  hoverable = false,
  padding = "md",
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-border/80 transition-all duration-[var(--transition-normal)] ease-out",
        glass ? "glass-surface" : "bg-white shadow-soft",
        hoverable &&
          "hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-medium focus-within:border-primary/25",
        paddingStyles[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
