/**
 * Distance / routing types — provider-swappable.
 * Providers: Google Distance Matrix | OpenRouteService | Mapbox | mock
 */

export type DistanceProviderId =
  | "google-distance-matrix"
  | "openrouteservice"
  | "mapbox"
  | "mock";

export interface DistanceRequest {
  pickup: string;
  drop: string;
  /** Future: departure time for traffic-aware ETAs */
  departureAt?: string;
}

export interface RouteEstimate {
  distanceKm: number;
  durationMinutes: number;
  /** Encoded polyline for future map rendering */
  polyline: string | null;
  provider: DistanceProviderId;
  /** True when values are architectural placeholders */
  isPlaceholder: boolean;
}

export interface DistanceProvider {
  readonly id: DistanceProviderId;
  estimateRoute(request: DistanceRequest): Promise<RouteEstimate>;
}
