import type {
  LocationAutocompleteRequest,
  LocationProvider,
  PlaceSuggestion,
} from "./location.types";

/**
 * Mock Places catalog — swap for Google Places / ORS / Mapbox later.
 * Components must never import this list directly.
 */
export const MOCK_PLACE_CATALOG: Array<{
  id: string;
  name: string;
  lat: number;
  lng: number;
}> = [
  { id: "place-chandigarh", name: "Chandigarh", lat: 30.7333, lng: 76.7794 },
  { id: "place-delhi", name: "Delhi", lat: 28.6139, lng: 77.209 },
  { id: "place-shimla", name: "Shimla", lat: 31.1048, lng: 77.1734 },
  { id: "place-manali", name: "Manali", lat: 32.2396, lng: 77.1887 },
  { id: "place-amritsar", name: "Amritsar", lat: 31.634, lng: 74.8723 },
  { id: "place-ludhiana", name: "Ludhiana", lat: 30.901, lng: 75.8573 },
  { id: "place-dharamshala", name: "Dharamshala", lat: 32.219, lng: 76.3234 },
  { id: "place-mohali", name: "Mohali", lat: 30.7046, lng: 76.7179 },
  { id: "place-panchkula", name: "Panchkula", lat: 30.6942, lng: 76.8606 },
];

function toSuggestion(entry: (typeof MOCK_PLACE_CATALOG)[number]): PlaceSuggestion {
  return {
    id: entry.id,
    description: entry.name,
    placeId: entry.id,
    coordinates: { lat: entry.lat, lng: entry.lng },
    provider: "mock",
  };
}

/**
 * Mock provider — autocomplete behaves like a real Places API.
 */
export const mockLocationProvider: LocationProvider = {
  id: "mock",

  async autocomplete(request: LocationAutocompleteRequest): Promise<PlaceSuggestion[]> {
    const query = request.query.trim().toLowerCase();
    if (query.length < 2) return [];

    // Simulate network latency for loading UX
    await new Promise((resolve) => setTimeout(resolve, 180));

    return MOCK_PLACE_CATALOG.filter((place) => place.name.toLowerCase().includes(query))
      .slice(0, 8)
      .map(toSuggestion);
  },

  async resolvePlace(placeId: string): Promise<PlaceSuggestion | null> {
    const match = MOCK_PLACE_CATALOG.find((place) => place.id === placeId);
    return match ? toSuggestion(match) : null;
  },
};
