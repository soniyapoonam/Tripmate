import { vehicleService } from "@/services/vehicle";
import type {
  VehicleAvailabilityRequest,
  VehicleAvailabilityResult,
} from "@/services/vehicle";
import { bookingConfig } from "@/config/booking.config";
import { businessConfig } from "@/config/business.config";

export type {
  VehicleAvailabilityRequest as AvailabilityRequest,
  VehicleAvailabilityResult as AvailabilityResult,
} from "@/services/vehicle";

/**
 * Availability service — dedicated facade over vehicle availability provider.
 * Mock today; Laravel availability endpoint later (implementation swap only).
 */
export const availabilityService = {
  async check(request: VehicleAvailabilityRequest): Promise<VehicleAvailabilityResult> {
    // Future: enforce business hours / service radius before provider call
    void bookingConfig.quote.availabilityDelayMs;
    void businessConfig.serviceRadiusKm;
    return vehicleService.checkAvailability(request);
  },

  /**
   * Whether a pickup time falls within configured business hours (HH:mm).
   */
  isWithinBusinessHours(pickupTime: string): boolean {
    if (!pickupTime) return false;
    const { start, end } = businessConfig.operatingHours;
    return pickupTime >= start && pickupTime <= end;
  },

  /**
   * Placeholder for geo radius checks once live Places coords exist.
   * Mock always returns true when city is in service areas (caller validates route).
   */
  isWithinServiceRadius(_distanceKm: number | null): boolean {
    if (_distanceKm == null) return true;
    return _distanceKm <= businessConfig.serviceRadiusKm;
  },
};
