"use client";

import { useCallback } from "react";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { availabilityService } from "@/services/availability";
import { useBookingLifecycle } from "@/features/booking/hooks/useBookingLifecycle";

/**
 * Availability hook — vehicle availability + quote readiness.
 */
export function useAvailability() {
  const quote = useBookingStore((s) => s.quote);
  const pickupDate = useBookingStore((s) => s.form.pickupDate);
  const pickupTime = useBookingStore((s) => s.form.pickupTime);
  const passengerCount = useBookingStore((s) => s.form.passengerCount);
  const runQuote = useBookingStore((s) => s.runQuote);
  const { lifecycle } = useBookingLifecycle();

  const checkAvailability = useCallback(
    () =>
      availabilityService.check({
        pickupDate,
        pickupTime,
        passengerCount,
      }),
    [pickupDate, pickupTime, passengerCount],
  );

  return {
    quote,
    lifecycle,
    isAvailable: lifecycle === "availability_found" || lifecycle === "vehicle_selected",
    isUnavailable: lifecycle === "availability_not_found",
    isSearching: lifecycle === "searching",
    vehicles: quote.vehicles,
    message: quote.message,
    isWithinBusinessHours: availabilityService.isWithinBusinessHours(pickupTime),
    checkAvailability,
    runQuote,
  };
}
