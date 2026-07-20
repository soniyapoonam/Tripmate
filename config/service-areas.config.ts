/**
 * Service areas — cities TripMate serves (mock catalog for Places later).
 */
export const serviceAreasConfig = {
  defaultRegion: "north-india",
  cities: [
    "Chandigarh",
    "Delhi",
    "Shimla",
    "Manali",
    "Amritsar",
    "Ludhiana",
    "Dharamshala",
    "Mohali",
    "Panchkula",
  ] as const,
  isSupportedCity(name: string): boolean {
    const normalized = name.trim().toLowerCase();
    return serviceAreasConfig.cities.some((city) => city.toLowerCase() === normalized);
  },
} as const;

export type ServiceAreasConfig = typeof serviceAreasConfig;
