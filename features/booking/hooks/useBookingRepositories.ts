"use client";

import { bookingRepository } from "@/repositories/booking.repository";
import { fareRepository } from "@/repositories/fare.repository";
import { locationRepository } from "@/repositories/location.repository";
import { vehicleRepository } from "@/repositories/vehicle.repository";

/**
 * Stable repository accessors for future screens.
 * Existing BookingWidget / modal continue using the Zustand store + services.
 */
export function useBookingRepositories() {
  return {
    booking: bookingRepository,
    vehicle: vehicleRepository,
    location: locationRepository,
    fare: fareRepository,
  } as const;
}
