import { cn } from "@/utils/cn";

export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn("animate-pulse rounded-[var(--radius-input)] bg-border/70", className)}
      aria-hidden
    />
  );
}
