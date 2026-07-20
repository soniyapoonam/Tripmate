"use client";

import { VEHICLE_FILTER_OPTIONS, type VehicleFilterId } from "@/services/vehicle";
import { cn } from "@/utils/cn";
import type { BookingFieldTone } from "@/features/booking/components/fieldStyles";

export interface VehicleFilterProps {
  value: VehicleFilterId;
  onChange: (value: VehicleFilterId) => void;
  tone?: BookingFieldTone;
  className?: string;
}

export function VehicleFilter({
  value,
  onChange,
  tone = "hero",
  className,
}: VehicleFilterProps) {
  const isHero = tone === "hero";

  return (
    <div className={cn("flex flex-wrap gap-2", className)} role="group" aria-label="Vehicle filter">
      {VEHICLE_FILTER_OPTIONS.map((option) => {
        const active = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300",
              active
                ? "border-primary bg-primary text-white shadow-glow"
                : isHero
                  ? "border-white/20 bg-white/10 text-white hover:border-primary/50"
                  : "border-border bg-white text-heading hover:border-primary hover:text-primary",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
