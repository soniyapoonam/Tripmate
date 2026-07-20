/**
 * Location / Places types — provider-swappable.
 * Providers: Google Places | OpenRouteService | Mapbox | mock
 */

export type LocationProviderId =
  | "google-places"
  | "openrouteservice"
  | "mapbox"
  | "mock";

export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface PlaceSuggestion {
  id: string;
  description: string;
  /** Provider place id (e.g. Google place_id) */
  placeId?: string;
  coordinates?: GeoCoordinates;
  provider: LocationProviderId;
}

export interface LocationAutocompleteRequest {
  query: string;
  /** Future: bias to North India / session token */
  sessionToken?: string;
  country?: string;
}

export interface LocationProvider {
  readonly id: LocationProviderId;
  autocomplete(request: LocationAutocompleteRequest): Promise<PlaceSuggestion[]>;
  resolvePlace(placeId: string): Promise<PlaceSuggestion | null>;
}
