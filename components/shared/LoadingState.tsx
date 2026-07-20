import Image from "next/image";

import { BRAND_ASSETS } from "@/constants/brand-assets";
import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/utils/cn";

export interface LoadingStateProps {
  label?: string;
  className?: string;
  fullScreen?: boolean;
}

export function LoadingState({
  label = "Loading TripMate…",
  className,
  fullScreen = false,
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-5 text-paragraph",
        fullScreen ? "min-h-[60vh] bg-section" : "py-16",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex flex-col items-center gap-4 rounded-[24px] border border-border bg-white px-10 py-8 shadow-medium">
        <Image
          src={BRAND_ASSETS.logoDark}
          alt="TripMate Travels"
          width={160}
          height={42}
          className="h-9 w-auto object-contain"
          priority
        />
        <Spinner size="md" label={label} />
        <p className="text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}
