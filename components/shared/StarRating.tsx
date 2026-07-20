import { Star } from "lucide-react";

import { cn } from "@/utils/cn";

export function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            "size-4",
            index < rating ? "fill-warning text-warning" : "text-border",
          )}
          aria-hidden
        />
      ))}
    </div>
  );
}
