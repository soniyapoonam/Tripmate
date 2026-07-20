"use client";

import { ArrowDown, MapPinned, Route, Timer } from "lucide-react";

import type { BookingFieldTone } from "@/features/booking/components/fieldStyles";
import { distanceService, type RouteEstimate } from "@/services/distance";
import { cn } from "@/utils/cn";

export interface RouteSummaryCardProps {
  pickup: string;
  drop: string;
  route: RouteEstimate | null;
  tone?: BookingFieldTone;
  loading?: boolean;
  className?: string;
}

export function RouteSummaryCard({
  pickup,
  drop,
  route,
  tone = "hero",
  loading = false,
  className,
}: RouteSummaryCardProps) {
  const isHero = tone === "hero";

  return (
    <aside
      className={cn(
        "rounded-[16px] border p-4",
        isHero ? "border-white/15 bg-white/5" : "border-border bg-section",
        className,
      )}
      data-route-summary
      aria-live="polite"
    >
      <h3
        className={cn(
          "mb-3 flex items-center gap-2 text-sm font-bold tracking-wide uppercase",
          isHero ? "text-primary-soft" : "text-primary",
        )}
      >
        <Route className="size-4" aria-hidden />
        Route Summary
      </h3>

      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <MapPinned
            className={cn("mt-0.5 size-4 shrink-0", isHero ? "text-white/55" : "text-paragraph")}
            aria-hidden
          />
          <div>
            <p className={cn("text-xs uppercase", isHero ? "text-white/50" : "text-paragraph")}>
              Pickup
            </p>
            <p className={cn("text-sm font-medium", isHero ? "text-white" : "text-heading")}>
              {pickup || "—"}
            </p>
          </div>
        </div>

        <div className={cn("flex justify-center", isHero ? "text-white/40" : "text-paragraph")}>
          <ArrowDown className="size-4" aria-hidden />
        </div>

        <div className="flex items-start gap-2">
          <MapPinned
            className={cn("mt-0.5 size-4 shrink-0", isHero ? "text-primary-soft" : "text-primary")}
            aria-hidden
          />
          <div>
            <p className={cn("text-xs uppercase", isHero ? "text-white/50" : "text-paragraph")}>
              Drop
            </p>
            <p className={cn("text-sm font-medium", isHero ? "text-white" : "text-heading")}>
              {drop || "—"}
            </p>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mt-4 grid grid-cols-2 gap-3 border-t pt-4",
          isHero ? "border-white/10" : "border-border",
        )}
      >
        <div>
          <p className={cn("text-xs uppercase", isHero ? "text-white/50" : "text-paragraph")}>
            Estimated Distance
          </p>
          <p className={cn("mt-1 text-sm font-semibold", isHero ? "text-white" : "text-heading")}>
            {loading
              ? "Calculating…"
              : route
                ? distanceService.formatDistance(route.distanceKm)
                : "—"}
          </p>
        </div>
        <div>
          <p
            className={cn(
              "flex items-center gap-1 text-xs uppercase",
              isHero ? "text-white/50" : "text-paragraph",
            )}
          >
            <Timer className="size-3.5" aria-hidden />
            Travel Time
          </p>
          <p className={cn("mt-1 text-sm font-semibold", isHero ? "text-white" : "text-heading")}>
            {loading
              ? "Calculating…"
              : route
                ? distanceService.formatDuration(route.durationMinutes)
                : "—"}
          </p>
        </div>
      </div>

      {route?.isPlaceholder ? (
        <p className={cn("mt-3 text-xs", isHero ? "text-white/45" : "text-paragraph")}>
          Placeholder estimate — live Distance API connects in a later phase.
        </p>
      ) : null}

      {/* Future Google Maps / polyline preview */}
      <div className="sr-only" aria-hidden data-map-preview-slot data-polyline-slot />
    </aside>
  );
}
