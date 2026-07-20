"use client";

import {
  getJourneyLabel,
  getVehicleLabel,
  type BookingFormValues,
} from "@/services/booking";
import { distanceService } from "@/services/distance";
import { fareService } from "@/services/fare";
import { cn } from "@/utils/cn";
import type { BookingFieldTone } from "@/features/booking/components/fieldStyles";

export interface BookingSummaryProps {
  values: BookingFormValues;
  tone?: BookingFieldTone;
  className?: string;
}

function SummaryRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: BookingFieldTone;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <dt
        className={cn(
          "text-xs font-semibold tracking-wide uppercase",
          tone === "hero" ? "text-white/55" : "text-paragraph",
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          "max-w-[60%] text-right text-sm font-medium break-words",
          tone === "hero" ? "text-white" : "text-heading",
        )}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

export function BookingSummary({
  values,
  tone = "hero",
  className,
}: BookingSummaryProps) {
  const distance =
    values.estimatedDistanceKm != null
      ? distanceService.formatDistance(values.estimatedDistanceKm)
      : "";
  const travelTime =
    values.estimatedDurationMinutes != null
      ? distanceService.formatDuration(values.estimatedDurationMinutes)
      : "";
  const fare =
    values.estimatedFareInr != null ? fareService.formatInr(values.estimatedFareInr) : "";

  return (
    <aside
      className={cn(
        "rounded-[16px] border p-4",
        tone === "hero" ? "border-white/15 bg-white/5" : "border-border bg-section",
        className,
      )}
      aria-live="polite"
      data-booking-summary
    >
      <h3
        className={cn(
          "mb-2 text-sm font-bold tracking-wide uppercase",
          tone === "hero" ? "text-primary-soft" : "text-primary",
        )}
      >
        Booking Summary
      </h3>
      <dl className={cn("divide-y", tone === "hero" ? "divide-white/10" : "divide-border")}>
        <SummaryRow tone={tone} label="Pickup" value={values.pickupLocation} />
        <SummaryRow tone={tone} label="Drop" value={values.dropLocation} />
        <SummaryRow tone={tone} label="Distance" value={distance} />
        <SummaryRow tone={tone} label="Travel Time" value={travelTime} />
        <SummaryRow tone={tone} label="Vehicle" value={getVehicleLabel(values.vehicleType)} />
        <SummaryRow
          tone={tone}
          label="Passengers"
          value={String(values.passengerCount || "")}
        />
        <SummaryRow tone={tone} label="Journey Type" value={getJourneyLabel(values.journeyType)} />
        <SummaryRow tone={tone} label="Estimated Fare" value={fare} />
      </dl>

      {/* Future: coupon / payment preview */}
      <div className="sr-only" aria-hidden data-coupon-slot data-payment-slot />
    </aside>
  );
}
