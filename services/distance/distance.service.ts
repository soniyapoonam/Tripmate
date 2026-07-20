import { mockDistanceProvider } from "./distance.providers";
import type {
  DistanceProvider,
  DistanceProviderId,
  DistanceRequest,
  RouteEstimate,
} from "./distance.types";

let activeProvider: DistanceProvider = mockDistanceProvider;

/**
 * Distance service — independent of fare / vehicle / booking UI.
 */
export const distanceService = {
  getProviderId(): DistanceProviderId {
    return activeProvider.id;
  },

  setProvider(provider: DistanceProvider) {
    activeProvider = provider;
  },

  async estimateRoute(request: DistanceRequest): Promise<RouteEstimate> {
    if (!request.pickup.trim() || !request.drop.trim()) {
      throw new Error("Pickup and drop are required to estimate distance.");
    }
    if (request.pickup.trim().toLowerCase() === request.drop.trim().toLowerCase()) {
      throw new Error("Pickup and drop cannot be the same.");
    }
    return activeProvider.estimateRoute(request);
  },

  formatDistance(km: number): string {
    return `${km.toFixed(1)} km`;
  },

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours <= 0) return `${mins} min`;
    if (mins === 0) return `${hours} hr`;
    return `${hours} hr ${mins} min`;
  },

  createGoogleDistanceMatrixProvider(): DistanceProvider {
    return {
      id: "google-distance-matrix",
      async estimateRoute() {
        throw new Error("Google Distance Matrix provider not connected yet.");
      },
    };
  },

  createOpenRouteServiceProvider(): DistanceProvider {
    return {
      id: "openrouteservice",
      async estimateRoute() {
        throw new Error("OpenRouteService distance provider not connected yet.");
      },
    };
  },

  createMapboxProvider(): DistanceProvider {
    return {
      id: "mapbox",
      async estimateRoute() {
        throw new Error("Mapbox distance provider not connected yet.");
      },
    };
  },
};
