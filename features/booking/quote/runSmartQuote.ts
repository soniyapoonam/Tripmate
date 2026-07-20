import { distanceService } from "@/services/distance";
import { fareService } from "@/services/fare";
import { vehicleService } from "@/services/vehicle";
import { availabilityService } from "@/services/availability";
import type { BookingFormValues } from "@/services/booking";
import type { BookingQuoteState } from "./quote.types";
import type { VehicleFilterId } from "@/services/vehicle";

/**
 * Orchestrates distance → availability → fare → vehicle matching.
 * Called only via bookingEngine.quote — UI stays provider-agnostic.
 */
export async function runSmartQuote(input: {
  form: BookingFormValues;
  filter: VehicleFilterId;
  onProgress?: (message: string) => void;
}): Promise<BookingQuoteState> {
  const { form, filter, onProgress } = input;

  onProgress?.("Calculating distance…");
  const route = await distanceService.estimateRoute({
    pickup: form.pickupLocation,
    drop: form.dropLocation,
    departureAt: `${form.pickupDate}T${form.pickupTime || "00:00"}`,
  });

  if (!availabilityService.isWithinServiceRadius(route.distanceKm)) {
    throw new Error("Invalid Route — trip is outside the configured service radius.");
  }

  onProgress?.("Checking availability…");
  const availability = await availabilityService.check({
    pickupDate: form.pickupDate,
    pickupTime: form.pickupTime,
    passengerCount: form.passengerCount,
  });

  if (!availability.available) {
    throw new Error(
      availability.message ?? "No vehicles available for the selected date and time.",
    );
  }

  const availableIds = availability.vehicles
    .filter((item) => item.available && item.vehicleId !== "luxury")
    .map((item) => item.vehicleId);

  if (availableIds.length === 0) {
    throw new Error("Vehicle unavailable for the selected date and time.");
  }

  onProgress?.("Estimating fares…");
  const coupon = form.couponCode ? fareService.resolveCoupon(form.couponCode) : null;

  const vehicles = vehicleService.matchVehicles({
    distanceKm: route.distanceKm,
    journeyType: form.journeyType,
    pickupTime: form.pickupTime,
    pickupDate: form.pickupDate,
    filter,
    passengerCount: form.passengerCount,
    availableVehicleIds: availableIds,
    discountAmount: coupon?.discountAmount,
    discountPercent: coupon?.discountPercent,
  });

  if (vehicles.length === 0) {
    throw new Error("Vehicle unavailable for the selected date and time.");
  }

  const preferredUnavailable =
    Boolean(form.vehicleType) && !availableIds.includes(form.vehicleType);

  return {
    status: "ready",
    route,
    vehicles,
    filter,
    message: preferredUnavailable
      ? "Selected vehicle unavailable for this slot. Showing other available vehicles."
      : route.isPlaceholder
        ? "Estimated route & fares (mock services — live APIs later)."
        : null,
  };
}

export function applyVehicleSelection(
  form: BookingFormValues,
  card: import("@/services/vehicle").VehicleQuoteCard,
): Partial<BookingFormValues> {
  return {
    vehicleType: vehicleService.toBookingVehicleType(card.bookingType),
    estimatedDistanceKm: form.estimatedDistanceKm,
    estimatedDurationMinutes: form.estimatedDurationMinutes,
    estimatedFareInr: card.fare.estimatedTotal,
  };
}

export { fareService, distanceService, vehicleService, availabilityService };
