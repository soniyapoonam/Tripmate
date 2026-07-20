import type { ImagePrompt } from "@/content/types";
import { FARE_RATE_CARDS } from "@/config/fare.config";
import type { VehicleType } from "@/services/booking/booking.types";

export type VehicleDefinitionId = VehicleType | "luxury";

/**
 * Central vehicle definitions — display + capacity + pricing pointers + availability.
 * Pricing amounts come from fare config rate cards (single source of truth).
 */
export interface VehicleDefinition {
  id: VehicleDefinitionId;
  bookingType: VehicleDefinitionId;
  displayName: string;
  passengers: number;
  luggage: number;
  baseFare: number;
  perKm: number;
  imagePlaceholder: ImagePrompt;
  available: boolean;
  ac: boolean;
}

function rate(vehicleKey: VehicleDefinitionId) {
  const card = FARE_RATE_CARDS.find((item) => item.vehicleKey === vehicleKey);
  return {
    baseFare: card?.baseFare ?? 0,
    perKm: card?.perKmRate ?? 0,
  };
}

function placeholder(
  id: string,
  fileName: string,
  alt: string,
  prompt?: string,
): ImagePrompt {
  return {
    id,
    fileName,
    alt,
    aspectRatio: "4:3",
    prompt: prompt ?? alt,
    negativePrompt: "cartoon, watermark, text",
  };
}

export const VEHICLE_DEFINITIONS: VehicleDefinition[] = [
  {
    id: "dzire",
    bookingType: "dzire",
    displayName: "Dzire",
    passengers: 4,
    luggage: 2,
    ...rate("dzire"),
    available: true,
    ac: true,
    imagePlaceholder: placeholder(
      "fleet-dzire",
      "fleet-dzire.webp",
      "TripMate Maruti Dzire",
    ),
  },
  {
    id: "sedan",
    bookingType: "sedan",
    displayName: "Sedan",
    passengers: 4,
    luggage: 3,
    ...rate("sedan"),
    available: true,
    ac: true,
    imagePlaceholder: placeholder("fleet-sedan", "fleet-sedan.webp", "TripMate sedan"),
  },
  {
    id: "ertiga",
    bookingType: "ertiga",
    displayName: "Ertiga",
    passengers: 7,
    luggage: 4,
    ...rate("ertiga"),
    available: true,
    ac: true,
    imagePlaceholder: placeholder(
      "fleet-ertiga",
      "fleet-ertiga.webp",
      "TripMate Maruti Ertiga",
    ),
  },
  {
    id: "suv",
    bookingType: "suv",
    displayName: "SUV",
    passengers: 6,
    luggage: 4,
    ...rate("suv"),
    available: true,
    ac: true,
    imagePlaceholder: placeholder("fleet-suv", "fleet-suv.webp", "TripMate SUV"),
  },
  {
    id: "innova-crysta",
    bookingType: "innova-crysta",
    displayName: "Innova Crysta",
    passengers: 7,
    luggage: 5,
    ...rate("innova-crysta"),
    available: true,
    ac: true,
    imagePlaceholder: placeholder(
      "fleet-innova",
      "fleet-innova.webp",
      "TripMate Innova Crysta",
    ),
  },
  {
    id: "tempo-traveller",
    bookingType: "tempo-traveller",
    displayName: "Tempo Traveller",
    passengers: 12,
    luggage: 10,
    ...rate("tempo-traveller"),
    available: true,
    ac: true,
    imagePlaceholder: placeholder(
      "fleet-tempo-traveller",
      "fleet-tempo-traveller.webp",
      "TripMate Tempo Traveller",
      "Photorealistic Tempo Traveller van three-quarter view, travel fleet photography",
    ),
  },
  {
    id: "luxury",
    bookingType: "luxury",
    displayName: "Luxury",
    passengers: 4,
    luggage: 3,
    ...rate("luxury"),
    available: false,
    ac: true,
    imagePlaceholder: placeholder(
      "fleet-luxury",
      "tripmate-luxury-fleet.webp",
      "TripMate luxury chauffeur vehicle",
      "Photorealistic premium luxury sedan three-quarter view, soft daylight, chauffeur taxi fleet photography",
    ),
  },
];

export const vehicleConfig = {
  definitions: VEHICLE_DEFINITIONS,
  /** Luxury stays out of public quote UI for now */
  hideFromPublicQuote: ["luxury"] as const,
  availability: {
    nightBlockedHours: { start: 1, end: 5 },
    sundayBlockedIds: ["suv"] as const,
  },
  getDefinitions() {
    return VEHICLE_DEFINITIONS;
  },
  getById(id: string) {
    return VEHICLE_DEFINITIONS.find((item) => item.id === id);
  },
  getPublicDefinitions() {
    return VEHICLE_DEFINITIONS.filter(
      (item) => item.available && !(vehicleConfig.hideFromPublicQuote as readonly string[]).includes(item.id),
    );
  },
} as const;

export type VehicleConfig = typeof vehicleConfig;
