"use client";

import { useMemo } from "react";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { resolveBookingLifecycle, resolveLoadingFromQuoteMessage } from "@/utils/booking-lifecycle";
import type { BookingLifecycleState } from "@/types/booking-domain";
import type { BookingLoadingState } from "@/types/loading";
import { BOOKING_LIFECYCLE_LABELS } from "@/types/booking-domain";
import { BOOKING_LOADING_LABELS } from "@/types/loading";

/**
 * Read-only lifecycle + loading projection from the shared booking store.
 */
export function useBookingLifecycle(): {
  lifecycle: BookingLifecycleState;
  lifecycleLabel: string;
  loading: BookingLoadingState;
  loadingLabel: string;
} {
  const flowOpen = useBookingStore((s) => s.flowOpen);
  const flowStep = useBookingStore((s) => s.flowStep);
  const quoteStatus = useBookingStore((s) => s.quote.status);
  const quoteMessage = useBookingStore((s) => s.quote.message);
  const vehicleCount = useBookingStore((s) => s.quote.vehicles.length);
  const selectedVehicleId = useBookingStore((s) => s.selectedQuoteVehicleId);
  const isSubmitting = useBookingStore((s) => s.isSubmitting);
  const hasLastSubmitted = useBookingStore((s) => Boolean(s.lastSubmitted));
  const cancelled = useBookingStore((s) => s.cancelled);
  const submitFailed = useBookingStore((s) => s.submitFailed);

  return useMemo(() => {
    const lifecycle = resolveBookingLifecycle({
      flowOpen,
      flowStep,
      quoteStatus,
      quoteMessage,
      vehicleCount,
      selectedVehicleId,
      isSubmitting,
      hasLastSubmitted,
      cancelled,
      submitFailed,
    });
    const loading = resolveLoadingFromQuoteMessage(
      quoteStatus === "loading" ? quoteMessage : null,
      isSubmitting,
    );
    return {
      lifecycle,
      lifecycleLabel: BOOKING_LIFECYCLE_LABELS[lifecycle],
      loading,
      loadingLabel: BOOKING_LOADING_LABELS[loading],
    };
  }, [
    flowOpen,
    flowStep,
    quoteStatus,
    quoteMessage,
    vehicleCount,
    selectedVehicleId,
    isSubmitting,
    hasLastSubmitted,
    cancelled,
    submitFailed,
  ]);
}
