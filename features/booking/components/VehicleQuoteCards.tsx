"use client";

import { Check, Snowflake, Users, Briefcase } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { fareService } from "@/services/fare";
import type { VehicleQuoteCard } from "@/services/vehicle";
import { cn } from "@/utils/cn";
import type { BookingFieldTone } from "@/features/booking/components/fieldStyles";

export interface VehicleQuoteCardsProps {
  vehicles: VehicleQuoteCard[];
  selectedVehicleId?: string | null;
  onSelect: (card: VehicleQuoteCard) => void;
  tone?: BookingFieldTone;
  className?: string;
  /** Show fare placeholder until Check Availability / fare engine runs. */
  placeholderFares?: boolean;
}

export function VehicleQuoteCards({
  vehicles,
  selectedVehicleId,
  onSelect,
  tone = "hero",
  className,
  placeholderFares = false,
}: VehicleQuoteCardsProps) {
  const isHero = tone === "hero";

  if (vehicles.length === 0) {
    return (
      <p className={cn("text-sm", isHero ? "text-white/70" : "text-paragraph")}>
        No vehicles match the current filter or passenger count.
      </p>
    );
  }

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-2", className)}>
      {vehicles.map((vehicle) => {
        const selected = selectedVehicleId === vehicle.id;

        return (
          <article
            key={vehicle.id}
            className={cn(
              "overflow-hidden rounded-[20px] border transition-all duration-300",
              isHero
                ? "border-white/15 bg-white/5"
                : "border-border bg-white shadow-soft",
              selected && "border-primary shadow-glow",
            )}
          >
            <VisualFrame image={vehicle.image} className="min-h-[140px] rounded-none" />
            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <h4 className={cn("text-lg font-semibold", isHero ? "text-white" : "text-heading")}>
                  {vehicle.name}
                </h4>
                {selected ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-xs font-semibold text-primary">
                    <Check className="size-3.5" aria-hidden />
                    Selected
                  </span>
                ) : null}
              </div>

              <ul
                className={cn(
                  "flex flex-wrap gap-3 text-xs",
                  isHero ? "text-white/70" : "text-paragraph",
                )}
              >
                <li className="inline-flex items-center gap-1">
                  <Users className="size-3.5" aria-hidden />
                  {vehicle.passengerCapacity} seats
                </li>
                <li className="inline-flex items-center gap-1">
                  <Briefcase className="size-3.5" aria-hidden />
                  {vehicle.luggageCapacity} bags
                </li>
                <li className="inline-flex items-center gap-1">
                  <Snowflake className="size-3.5" aria-hidden />
                  {vehicle.ac ? "AC" : "Non-AC"}
                </li>
              </ul>

              <p className={cn("text-base font-bold", isHero ? "text-primary-soft" : "text-primary")}>
                {placeholderFares
                  ? "Est. Fare —"
                  : `Est. ${fareService.formatInr(vehicle.fare.estimatedTotal)}`}
              </p>

              <Button
                type="button"
                size="sm"
                fullWidth
                variant={selected ? "primary" : isHero ? "secondary" : "outline"}
                className={
                  !selected && isHero
                    ? "border-white text-white hover:bg-white hover:text-heading"
                    : "hover:text-white"
                }
                onClick={() => onSelect(vehicle)}
              >
                {selected ? "Selected" : "Select Vehicle"}
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
