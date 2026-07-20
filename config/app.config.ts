import { env } from "@/lib/env";

/**
 * Application-level configuration.
 * Prefer this over hardcoding URLs / timeouts in components.
 */
export const appConfig = {
  name: env.appName,
  url: env.appUrl,
  api: {
    baseUrl: env.apiBaseUrl,
    publicUrl: env.apiUrl,
    timeoutMs: 30_000,
    retry: 1,
    defaultHeaders: {
      "X-TripMate-Client": "web",
    } as Record<string, string>,
  },
  auth: {
    tokenStorageKey: "tripmate_token",
  },
  maps: {
    googleMapsApiKey: env.googleMapsApiKey,
    googleMapsKey: env.googleMapsKey,
  },
  providers: {
    places: env.placesProvider,
    routes: env.routesProvider,
  },
  whatsapp: {
    number: env.whatsappNumber,
  },
  payment: {
    provider: env.paymentProvider,
    razorpayKeyId: env.razorpayKeyId,
  },
  features: {
    useMockServices: env.placesProvider === "mock" && env.routesProvider === "mock",
    enableLiveLaravel: false,
    enableGooglePlaces: env.placesProvider === "google",
    enableGoogleRoutes: env.routesProvider === "google",
    enablePayments: false,
  },
} as const;

export type AppConfig = typeof appConfig;
