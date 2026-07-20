/**
 * Reusable async loading states for booking orchestration.
 * Components may map these to spinners without hardcoding copy.
 */

export type BookingLoadingState =
  | "idle"
  | "checking_availability"
  | "calculating_distance"
  | "calculating_fare"
  | "loading_vehicles"
  | "submitting_booking";

export const BOOKING_LOADING_LABELS: Record<BookingLoadingState, string> = {
  idle: "",
  checking_availability: "Checking Availability",
  calculating_distance: "Calculating Distance",
  calculating_fare: "Calculating Fare",
  loading_vehicles: "Loading Vehicles",
  submitting_booking: "Submitting Booking",
};

/** Map progress messages from quote orchestration → loading state */
export function resolveBookingLoadingState(message: string | null | undefined): BookingLoadingState {
  if (!message) return "idle";
  const lower = message.toLowerCase();
  if (lower.includes("distance")) return "calculating_distance";
  if (lower.includes("availability")) return "checking_availability";
  if (lower.includes("fare")) return "calculating_fare";
  if (lower.includes("vehicle")) return "loading_vehicles";
  if (lower.includes("book") || lower.includes("submit")) return "submitting_booking";
  return "checking_availability";
}
