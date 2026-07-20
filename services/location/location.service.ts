import { mockLocationProvider } from "./location.providers";
import type {
  LocationAutocompleteRequest,
  LocationProvider,
  LocationProviderId,
  PlaceSuggestion,
} from "./location.types";

let activeProvider: LocationProvider = mockLocationProvider;

/**
 * Location service — UI calls this only.
 * Swap providers without touching components.
 */
export const locationService = {
  getProviderId(): LocationProviderId {
    return activeProvider.id;
  },

  setProvider(provider: LocationProvider) {
    activeProvider = provider;
  },

  async autocomplete(request: LocationAutocompleteRequest): Promise<PlaceSuggestion[]> {
    const query = request.query.trim();
    if (query.length < 2) return [];
    return activeProvider.autocomplete(request);
  },

  async resolvePlace(placeId: string): Promise<PlaceSuggestion | null> {
    return activeProvider.resolvePlace(placeId);
  },

  /**
   * Future: Google Places AutocompleteService adapter.
   * Wire API key + session tokens here — do not call from UI.
   */
  createGooglePlacesProvider(): LocationProvider {
    return {
      id: "google-places",
      async autocomplete() {
        throw new Error("Google Places provider not connected yet.");
      },
      async resolvePlace() {
        throw new Error("Google Places provider not connected yet.");
      },
    };
  },

  createOpenRouteServiceProvider(): LocationProvider {
    return {
      id: "openrouteservice",
      async autocomplete() {
        throw new Error("OpenRouteService provider not connected yet.");
      },
      async resolvePlace() {
        throw new Error("OpenRouteService provider not connected yet.");
      },
    };
  },

  createMapboxProvider(): LocationProvider {
    return {
      id: "mapbox",
      async autocomplete() {
        throw new Error("Mapbox provider not connected yet.");
      },
      async resolvePlace() {
        throw new Error("Mapbox provider not connected yet.");
      },
    };
  },
};
