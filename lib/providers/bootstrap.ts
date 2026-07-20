import { env } from "@/lib/env";
import { locationService } from "@/services/location";
import { distanceService } from "@/services/distance";
import { fareService } from "@/services/fare";
import { mockFareProvider } from "@/services/fare/fare.providers";
import { vehicleService } from "@/services/vehicle";
import { mockVehicleProvider } from "@/services/vehicle/vehicle.providers";
import { bookingService, mockBookingProvider } from "@/services/booking/booking.service";
import { notificationService, mockNotificationProvider } from "@/services/notification/notification.service";

/**
 * Bootstrap providers from env.
 * Google adapters are not connected — selecting "google" keeps mock until wired.
 * Safe to call multiple times (idempotent defaults).
 */
export function bootstrapBookingProviders(): void {
  // Places
  if (env.placesProvider === "google") {
    // Placeholder: locationService.setProvider(locationService.createGooglePlacesProvider());
    // Keep mock until Google Places is implemented.
    void locationService.getProviderId();
  }

  // Routes / distance
  if (env.routesProvider === "google") {
    // Placeholder: distanceService.setProvider(distanceService.createGoogleDistanceMatrixProvider());
    void distanceService.getProviderId();
  }

  fareService.setProvider(mockFareProvider);
  vehicleService.setProvider(mockVehicleProvider);
  bookingService.setProvider(mockBookingProvider);
  notificationService.setProvider(mockNotificationProvider);
}

/** Run once on client module load for architecture readiness (no UI impact). */
let bootstrapped = false;
export function ensureBookingProvidersBootstrapped() {
  if (bootstrapped) return;
  bootstrapped = true;
  bootstrapBookingProviders();
}
