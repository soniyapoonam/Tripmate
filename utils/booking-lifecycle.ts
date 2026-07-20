import type { BookingFlowStep } from "@/features/booking/store/useBookingStore";
import type { QuoteStatus } from "@/features/booking/quote/quote.types";
import type { BookingLifecycleState } from "@/types/booking-domain";
import type { BookingLoadingState } from "@/types/loading";
import { resolveBookingLoadingState } from "@/types/loading";
import { appErrorFromMessage } from "@/types/errors";

/**
 * Central booking lifecycle resolver.
 * Hero + /book-now share Zustand store; this projects the state machine.
 */
export function resolveBookingLifecycle(input: {
  flowOpen: boolean;
  flowStep: BookingFlowStep;
  quoteStatus: QuoteStatus;
  quoteMessage?: string | null;
  vehicleCount?: number;
  selectedVehicleId: string | null;
  isSubmitting: boolean;
  hasLastSubmitted: boolean;
  submitFailed?: boolean;
  cancelled?: boolean;
}): BookingLifecycleState {
  if (input.cancelled) {
    return "cancelled";
  }
  if (input.hasLastSubmitted || input.flowStep === "success") {
    return "booking_success";
  }
  if (input.isSubmitting) {
    return "booking_processing";
  }
  if (input.submitFailed) {
    return "booking_failed";
  }
  if (input.quoteStatus === "error") {
    const code = appErrorFromMessage(input.quoteMessage ?? "").code;
    if (code === "ROUTE_NOT_FOUND" || code === "VEHICLE_UNAVAILABLE") {
      return "availability_not_found";
    }
    return "availability_not_found";
  }
  if (input.quoteStatus === "loading") {
    return "searching";
  }
  if (input.flowStep === "customer") {
    return "customer_details";
  }
  if (input.quoteStatus === "ready") {
    if ((input.vehicleCount ?? 0) === 0) {
      return "availability_not_found";
    }
    if (input.selectedVehicleId) {
      return "vehicle_selected";
    }
    return "availability_found";
  }
  if (input.flowOpen && input.flowStep === "quote") {
    return "searching";
  }
  return "idle";
}

export function resolveLoadingFromQuoteMessage(
  message: string | null | undefined,
  isSubmitting?: boolean,
): BookingLoadingState {
  if (isSubmitting) return "submitting_booking";
  return resolveBookingLoadingState(message);
}
