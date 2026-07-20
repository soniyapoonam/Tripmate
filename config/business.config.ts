import { env } from "@/lib/env";
import { bookingConfig } from "@/config/booking.config";

/**
 * Business settings — operational defaults (not UI copy).
 */
export const businessConfig = {
  brandName: env.appName,
  supportWhatsApp: env.whatsappNumber,
  bookingReferencePrefix: bookingConfig.referencePrefix,
  timezone: "Asia/Kolkata",
  currency: "INR" as const,
  defaultLocale: "en-IN",
  /** Business hours (24h HH:mm) */
  operatingHours: {
    start: "05:00",
    end: "23:30",
  },
  /**
   * Max one-way trip distance (km) for mock + future geo checks.
   * Long-haul hill routes (e.g. Delhi–Manali) stay within this envelope.
   */
  serviceRadiusKm: 600,
  providers: {
    places: env.placesProvider,
    routes: env.routesProvider,
    booking: "mock" as const,
    fare: "config" as const,
    notification: "mock" as const,
  },
} as const;

export type BusinessConfig = typeof businessConfig;
