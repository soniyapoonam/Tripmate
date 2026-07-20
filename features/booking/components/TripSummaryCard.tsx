"use client";

import { BadgeCheck, ClipboardList } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { BookingFieldTone } from "@/features/booking/components/fieldStyles";
import {
  BOOKING_FORM_ID,
  getJourneyLabel,
  getVehicleLabel,
  type BookingFormValues,
} from "@/services/booking";
import { distanceService } from "@/services/distance";
import { fareService } from "@/services/fare";
import type { QuoteStatus } from "@/features/booking/quote/quote.types";
import { cn } from "@/utils/cn";

export interface TripSummaryCardProps {
  values: BookingFormValues;
  quoteStatus: QuoteStatus;
  quoteMessage?: string | null;
  tone?: BookingFieldTone;
  canBook?: boolean;
  /** When true, Book Now is rendered under the summary. */
  showBookNow?: boolean;
  className?: string;
}

function Row({
  label,
  value,
  tone,
  emphasize,
}: {
  label: string;
  value: string;
  tone: BookingFieldTone;
  emphasize?: boolean;
}) {
  const isHero = tone === "hero";
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt
        className={cn(
          "text-xs font-semibold tracking-wide uppercase",
          isHero ? "text-white/55" : "text-paragraph",
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          "max-w-[62%] text-right text-sm font-medium break-words",
          emphasize
            ? isHero
              ? "text-primary-soft"
              : "text-primary"
            : isHero
              ? "text-white"
              : "text-heading",
        )}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

function availabilityLabel(status: QuoteStatus, message?: string | null): string {
  if (status === "loading") return "Checking availability…";
  if (status === "ready") return "Available for booking";
  if (status === "error") return message || "Unavailable — try again";
  return "Pending check";
}

/**
 * Trip Summary — placeholders until Check Availability / APIs update values.
 * Distance is never an input field.
 */
export function TripSummaryCard({
  values,
  quoteStatus,
  quoteMessage,
  tone = "hero",
  canBook = false,
  showBookNow = true,
  className,
}: TripSummaryCardProps) {
  const isHero = tone === "hero";
  const distance =
    values.estimatedDistanceKm != null
      ? distanceService.formatDistance(values.estimatedDistanceKm)
      : quoteStatus === "loading"
        ? "Calculating…"
        : "—";
  const travelTime =
    values.estimatedDurationMinutes != null
      ? distanceService.formatDuration(values.estimatedDurationMinutes)
      : quoteStatus === "loading"
        ? "Calculating…"
        : "—";
  const fare =
    values.estimatedFareInr != null
      ? fareService.formatInr(values.estimatedFareInr)
      : quoteStatus === "loading"
        ? "Calculating…"
        : "—";

  return (
    <aside
      className={cn(
        "rounded-[var(--radius-hero-card)] border p-5 shadow-large sm:p-6",
        isHero ? "glass-surface border-white/20" : "border-border bg-white",
        className,
      )}
      aria-live="polite"
      data-trip-summary
    >
      <h3
        className={cn(
          "mb-4 flex items-center gap-2 text-sm font-bold tracking-wide uppercase",
          isHero ? "text-primary-soft" : "text-primary",
        )}
      >
        <ClipboardList className="size-4" aria-hidden />
        Trip Summary
      </h3>

      <dl className={cn("divide-y", isHero ? "divide-white/10" : "divide-border")}>
        <Row tone={tone} label="Pickup" value={values.pickupLocation} />
        <Row tone={tone} label="Destination" value={values.dropLocation} />
        <Row tone={tone} label="Distance" value={distance} />
        <Row tone={tone} label="Travel Time" value={travelTime} />
        <Row tone={tone} label="Selected Vehicle" value={getVehicleLabel(values.vehicleType)} />
        <Row tone={tone} label="Passengers" value={String(values.passengerCount || "—")} />
        <Row tone={tone} label="Journey Type" value={getJourneyLabel(values.journeyType)} />
        <Row tone={tone} label="Estimated Fare" value={fare} emphasize />
        <div className="flex items-start justify-between gap-4 py-2.5">
          <dt
            className={cn(
              "text-xs font-semibold tracking-wide uppercase",
              isHero ? "text-white/55" : "text-paragraph",
            )}
          >
            Availability
          </dt>
          <dd
            className={cn(
              "inline-flex max-w-[62%] items-center justify-end gap-1.5 text-right text-sm font-semibold",
              quoteStatus === "ready"
                ? "text-success"
                : quoteStatus === "error"
                  ? "text-error"
                  : isHero
                    ? "text-white/80"
                    : "text-heading",
            )}
          >
            {quoteStatus === "ready" ? <BadgeCheck className="size-4 shrink-0" aria-hidden /> : null}
            {availabilityLabel(quoteStatus, quoteMessage)}
          </dd>
        </div>
      </dl>

      {showBookNow ? (
        <div
          className={cn(
            "mt-5 border-t pt-5",
            isHero ? "border-white/10" : "border-border",
          )}
        >
          <Button
            type="submit"
            form={BOOKING_FORM_ID}
            size="sm"
            fullWidth
            disabled={!canBook}
            className="hover:text-white"
          >
            Book Now
          </Button>
        </div>
      ) : null}
    </aside>
  );
}
