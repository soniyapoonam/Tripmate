"use client";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { useBookingLifecycle } from "@/features/booking/hooks/useBookingLifecycle";
import { bookingEngine } from "@/features/booking/engine/bookingEngine";

/**
 * Primary booking hook — shared Hero + /book-now state.
 * Facade over the global Zustand booking store + lifecycle + engine.
 */
export function useBooking() {
  const store = useBookingStore();
  const lifecycle = useBookingLifecycle();

  return {
    ...store,
    ...lifecycle,
    engine: bookingEngine,
  };
}
