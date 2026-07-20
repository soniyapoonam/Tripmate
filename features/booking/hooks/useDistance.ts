"use client";

import { useCallback } from "react";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { locationRepository } from "@/repositories/location.repository";
import { calculateDistance, calculateTripTime, estimateArrival } from "@/utils/booking";

/**
 * Distance / route hook — mock today, Google Routes later via provider swap.
 */
export function useDistance() {
  const pickup = useBookingStore((s) => s.form.pickupLocation);
  const drop = useBookingStore((s) => s.form.dropLocation);
  const distanceKm = useBookingStore((s) => s.form.estimatedDistanceKm);
  const durationMinutes = useBookingStore((s) => s.form.estimatedDurationMinutes);
  const route = useBookingStore((s) => s.quote.route);
  const quoteStatus = useBookingStore((s) => s.quote.status);

  const estimateRoute = useCallback(
    (from: string, to: string) => locationRepository.estimateRoute({ pickup: from, drop: to }),
    [],
  );

  return {
    pickup,
    drop,
    distanceKm,
    durationMinutes,
    route,
    isCalculating: quoteStatus === "loading",
    estimateRoute,
    calculateDistance,
    calculateTripTime,
    estimateArrival,
    formatDistance: locationRepository.formatDistance,
    formatDuration: locationRepository.formatDuration,
  };
}
