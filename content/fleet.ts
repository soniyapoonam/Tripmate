import type { FleetItem } from "@/content/types";

export const fleet: FleetItem[] = [
  {
    slug: "maruti-dzire",
    name: "Maruti Dzire",
    category: "Sedan",
    passengers: "3 + 1",
    luggage: "2 medium bags",
    bestFor: "City transfers, airport drops, and comfortable one-way travel",
    features: ["AC cabin", "Smooth city ride", "Fuel efficient", "Experienced chauffeur"],
    image: {
      id: "fleet-dzire",
      fileName: "tripmate-maruti-dzire-fleet.webp",
      alt: "Maruti Dzire sedan from TripMate Travels fleet",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Maruti Dzire sedan three-quarter view on clean asphalt, soft daylight, premium taxi fleet photography, sharp reflections, North India urban backdrop softly blurred",
      negativePrompt: "cartoon, dirty car, watermark, text, damaged body",
    },
  },
  {
    slug: "maruti-ertiga",
    name: "Maruti Ertiga",
    category: "MPV",
    passengers: "6 + 1",
    luggage: "3–4 bags",
    bestFor: "Family trips and small group outstation journeys",
    features: ["Spacious seating", "Strong AC", "Highway comfort", "Family-friendly cabin"],
    image: {
      id: "fleet-ertiga",
      fileName: "tripmate-maruti-ertiga-fleet.webp",
      alt: "Maruti Ertiga MPV from TripMate Travels fleet",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Maruti Ertiga parked on scenic roadside, soft morning light, family travel mood, premium chauffeur taxi photography, ultra HD",
      negativePrompt: "cartoon, watermark, muddy vehicle, text",
    },
  },
  {
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    category: "MPV",
    passengers: "6 + 1",
    luggage: "4–5 bags",
    bestFor: "Long-distance comfort, hills, and premium group travel",
    features: ["Captain seats option", "Smooth highway ride", "Generous boot space", "Preferred for hills"],
    image: {
      id: "fleet-innova",
      fileName: "tripmate-toyota-innova-crysta-fleet.webp",
      alt: "Toyota Innova Crysta in TripMate Travels premium fleet",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Toyota Innova Crysta in pearl white, three-quarter angle, premium taxi fleet styling, clean reflections, soft daylight, North India setting",
      negativePrompt: "cartoon, watermark, text, damaged panels",
    },
  },
  {
    slug: "sedan",
    name: "Sedan",
    category: "Sedan",
    passengers: "3 + 1",
    luggage: "2–3 bags",
    bestFor: "Everyday taxi travel and corporate city rides",
    features: ["AC cabin", "Clean interiors", "Quiet ride", "Reliable chauffeur"],
    image: {
      id: "fleet-sedan",
      fileName: "tripmate-sedan-fleet.webp",
      alt: "Comfortable sedan from TripMate Travels taxi fleet",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic white sedan three-quarter view on clean asphalt, soft studio-like daylight, luxury taxi fleet photography, sharp reflections",
      negativePrompt: "cartoon, dirty car, watermark, text, damaged body",
    },
  },
  {
    slug: "suv",
    name: "SUV",
    category: "SUV",
    passengers: "5 + 1",
    luggage: "4 bags",
    bestFor: "Family outstation journeys and highway comfort",
    features: ["Higher seating", "Strong AC", "Highway stability", "Extra luggage space"],
    image: {
      id: "fleet-suv",
      fileName: "tripmate-suv-fleet.webp",
      alt: "Spacious SUV from TripMate Travels ready for family travel",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic modern SUV parked on scenic roadside with soft mountain background, family travel mood, cinematic golden hour, ultra HD",
      negativePrompt: "cartoon, watermark, muddy off-road extreme, text",
    },
  },
];

export function getFleetBySlug(slug: string) {
  return fleet.find((item) => item.slug === slug);
}
