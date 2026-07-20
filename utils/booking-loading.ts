/**
 * Reusable loading handlers for booking orchestration.
 * UI may subscribe via useBookingLifecycle().loading — no redesign required.
 */

import type { BookingLoadingState } from "@/types/loading";
import { BOOKING_LOADING_LABELS, resolveBookingLoadingState } from "@/types/loading";

export type BookingLoadingHandlers = {
  state: BookingLoadingState;
  label: string;
  isIdle: boolean;
  isDistance: boolean;
  isFare: boolean;
  isAvailability: boolean;
  isBooking: boolean;
  setFromMessage: (message: string | null | undefined) => BookingLoadingState;
  setSubmitting: () => BookingLoadingState;
  reset: () => BookingLoadingState;
};

export function createBookingLoadingHandlers(
  initial: BookingLoadingState = "idle",
): BookingLoadingHandlers {
  let state: BookingLoadingState = initial;

  const sync = (next: BookingLoadingState): BookingLoadingState => {
    state = next;
    return state;
  };

  return {
    get state() {
      return state;
    },
    get label() {
      return BOOKING_LOADING_LABELS[state];
    },
    get isIdle() {
      return state === "idle";
    },
    get isDistance() {
      return state === "calculating_distance";
    },
    get isFare() {
      return state === "calculating_fare";
    },
    get isAvailability() {
      return state === "checking_availability" || state === "loading_vehicles";
    },
    get isBooking() {
      return state === "submitting_booking";
    },
    setFromMessage(message) {
      return sync(resolveBookingLoadingState(message));
    },
    setSubmitting() {
      return sync("submitting_booking");
    },
    reset() {
      return sync("idle");
    },
  };
}

export function isBookingBusy(state: BookingLoadingState): boolean {
  return state !== "idle";
}
