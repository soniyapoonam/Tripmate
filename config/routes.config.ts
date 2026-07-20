import { serviceAreasConfig } from "@/config/service-areas.config";

/**
 * Supported mock routes — distance provider reads this matrix.
 * Replace with Google Routes API later (implementation file only).
 */
export interface SupportedRoute {
  from: string;
  to: string;
  distanceKm: number;
  durationMinutes: number;
}

export const SUPPORTED_ROUTES: SupportedRoute[] = [
  { from: "chandigarh", to: "delhi", distanceKm: 250, durationMinutes: 4 * 60 + 35 },
  { from: "chandigarh", to: "shimla", distanceKm: 112, durationMinutes: 3 * 60 + 20 },
  { from: "chandigarh", to: "manali", distanceKm: 305, durationMinutes: 7 * 60 + 15 },
  { from: "chandigarh", to: "amritsar", distanceKm: 230, durationMinutes: 4 * 60 },
  { from: "chandigarh", to: "ludhiana", distanceKm: 105, durationMinutes: 2 * 60 },
  { from: "chandigarh", to: "dharamshala", distanceKm: 245, durationMinutes: 5 * 60 + 45 },
  { from: "delhi", to: "chandigarh", distanceKm: 245, durationMinutes: 4 * 60 + 20 },
  { from: "chandigarh", to: "mohali", distanceKm: 12, durationMinutes: 35 },
  { from: "chandigarh", to: "panchkula", distanceKm: 16, durationMinutes: 40 },
  { from: "mohali", to: "chandigarh", distanceKm: 12, durationMinutes: 35 },
  { from: "panchkula", to: "chandigarh", distanceKm: 16, durationMinutes: 40 },
  { from: "mohali", to: "panchkula", distanceKm: 22, durationMinutes: 50 },
  { from: "panchkula", to: "mohali", distanceKm: 22, durationMinutes: 50 },
  { from: "delhi", to: "shimla", distanceKm: 350, durationMinutes: 7 * 60 + 30 },
  { from: "delhi", to: "manali", distanceKm: 540, durationMinutes: 12 * 60 },
  { from: "delhi", to: "amritsar", distanceKm: 450, durationMinutes: 8 * 60 },
  { from: "amritsar", to: "chandigarh", distanceKm: 230, durationMinutes: 4 * 60 },
  { from: "ludhiana", to: "chandigarh", distanceKm: 105, durationMinutes: 2 * 60 },
  { from: "shimla", to: "chandigarh", distanceKm: 112, durationMinutes: 3 * 60 + 20 },
  { from: "manali", to: "chandigarh", distanceKm: 305, durationMinutes: 7 * 60 + 15 },
  { from: "dharamshala", to: "chandigarh", distanceKm: 245, durationMinutes: 5 * 60 + 45 },
];

/** Configurable service cities (Chandigarh hub + destinations) */
export const SUPPORTED_CITIES = serviceAreasConfig.cities;

export const routesConfig = {
  routes: SUPPORTED_ROUTES,
  cities: SUPPORTED_CITIES,
  hub: "Chandigarh" as const,
  find(from: string, to: string): SupportedRoute | null {
    return (
      SUPPORTED_ROUTES.find((route) => route.from === from && route.to === to) ?? null
    );
  },
  isSupportedCity(name: string): boolean {
    return serviceAreasConfig.isSupportedCity(name);
  },
} as const;

export type RoutesConfig = typeof routesConfig;
