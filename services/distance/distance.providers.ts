import { routesConfig, type SupportedRoute } from "@/config/routes.config";
import { serviceAreasConfig } from "@/config/service-areas.config";
import type { DistanceProvider, DistanceRequest, RouteEstimate } from "./distance.types";

/** @deprecated Prefer SupportedRoute from config/routes.config */
export type MockRouteDefinition = SupportedRoute;

/** @deprecated Prefer routesConfig.routes */
export const MOCK_ROUTE_MATRIX: SupportedRoute[] = routesConfig.routes;

const KNOWN_CITIES = serviceAreasConfig.cities.map((city) => city.toLowerCase());

/** Extract a known city token from free-text location input. */
export function normalizeCityToken(input: string): string | null {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (!normalized) return null;

  const exact = KNOWN_CITIES.find((city) => city === normalized);
  if (exact) return exact;

  const ranked = [...KNOWN_CITIES].sort((a, b) => b.length - a.length);
  for (const city of ranked) {
    if (normalized.includes(city)) return city;
  }
  return null;
}

export function findMockRoute(pickup: string, drop: string): SupportedRoute | null {
  const from = normalizeCityToken(pickup);
  const to = normalizeCityToken(drop);
  if (!from || !to) return null;
  return routesConfig.find(from, to);
}

/**
 * Mock distance provider — fixed city routes from config/routes.config.
 * Swap implementation for Google Routes later.
 */
export const mockDistanceProvider: DistanceProvider = {
  id: "mock",

  async estimateRoute(request: DistanceRequest): Promise<RouteEstimate> {
    await new Promise((resolve) => setTimeout(resolve, 420));

    const route = findMockRoute(request.pickup, request.drop);
    if (!route) {
      throw new Error(
        "Route not found for the selected pickup and drop. Try cities like Chandigarh, Delhi, Shimla, or Manali.",
      );
    }

    return {
      distanceKm: route.distanceKm,
      durationMinutes: route.durationMinutes,
      polyline: null,
      provider: "mock",
      isPlaceholder: true,
    };
  },
};
