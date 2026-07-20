import type { VehicleType } from "@/services/booking/booking.types";
import type { QuotableVehicle } from "./vehicle.types";

export interface VehicleAvailabilityRequest {
  pickupDate: string;
  pickupTime: string;
  passengerCount?: number;
  vehicleIds?: string[];
}

export interface VehicleAvailabilityItem {
  vehicleId: string;
  bookingType: VehicleType | "luxury";
  available: boolean;
  reason?: string;
}

export interface VehicleAvailabilityResult {
  available: boolean;
  message?: string;
  vehicles: VehicleAvailabilityItem[];
}

function parseHour(pickupTime: string): number | null {
  const [hoursRaw] = pickupTime.split(":");
  const hours = Number.parseInt(hoursRaw ?? "", 10);
  return Number.isNaN(hours) ? null : hours;
}

function isSunday(isoDate: string): boolean {
  if (!isoDate) return false;
  const date = new Date(`${isoDate}T12:00:00`);
  return !Number.isNaN(date.getTime()) && date.getDay() === 0;
}

/**
 * Mock availability engine — date/time aware.
 * Replace with Laravel availability endpoint later.
 */
export function checkMockVehicleAvailability(
  catalog: QuotableVehicle[],
  request: VehicleAvailabilityRequest,
): VehicleAvailabilityResult {
  const hour = parseHour(request.pickupTime);
  const sunday = isSunday(request.pickupDate);

  const vehicles: VehicleAvailabilityItem[] = catalog.map((vehicle) => {
    // Late-night window: Innova / Luxury blocked (driver rest mock)
    if (hour != null && (hour >= 1 && hour < 5) && (vehicle.id === "innova-crysta" || vehicle.id === "luxury")) {
      return {
        vehicleId: vehicle.id,
        bookingType: vehicle.bookingType,
        available: false,
        reason: "Vehicle unavailable for the selected time",
      };
    }

    // Sunday peak: SUV fleet rotated offline in mock
    if (sunday && vehicle.id === "suv") {
      return {
        vehicleId: vehicle.id,
        bookingType: vehicle.bookingType,
        available: false,
        reason: "Vehicle unavailable for the selected date",
      };
    }

    // Capacity gate
    if (request.passengerCount && vehicle.passengerCapacity < request.passengerCount) {
      return {
        vehicleId: vehicle.id,
        bookingType: vehicle.bookingType,
        available: false,
        reason: "Vehicle unavailable for the selected passenger count",
      };
    }

    return {
      vehicleId: vehicle.id,
      bookingType: vehicle.bookingType,
      available: true,
    };
  });

  const filtered = request.vehicleIds?.length
    ? vehicles.filter((item) => request.vehicleIds!.includes(item.vehicleId))
    : vehicles;

  const availableCount = filtered.filter((item) => item.available).length;

  return {
    available: availableCount > 0,
    message:
      availableCount > 0
        ? undefined
        : "No vehicles available for the selected date and time. Try another slot.",
    vehicles: filtered,
  };
}
