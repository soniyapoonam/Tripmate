import { locationService } from "@/services/location";
import { distanceService } from "@/services/distance";
import type { LocationAutocompleteRequest, PlaceSuggestion } from "@/services/location";
import type { DistanceRequest, RouteEstimate } from "@/services/distance";

/**
 * Location + distance repository.
 * Autocomplete / route estimate go through services (mock → Google later).
 */
export const locationRepository = {
  autocomplete(request: LocationAutocompleteRequest): Promise<PlaceSuggestion[]> {
    return locationService.autocomplete(request);
  },

  resolvePlace(placeId: string): Promise<PlaceSuggestion | null> {
    return locationService.resolvePlace(placeId);
  },

  estimateRoute(request: DistanceRequest): Promise<RouteEstimate> {
    return distanceService.estimateRoute(request);
  },

  formatDistance(km: number) {
    return distanceService.formatDistance(km);
  },

  formatDuration(minutes: number) {
    return distanceService.formatDuration(minutes);
  },

  getLocationProviderId() {
    return locationService.getProviderId();
  },

  getDistanceProviderId() {
    return distanceService.getProviderId();
  },
};
