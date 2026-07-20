import type { DestinationItem } from "@/content/types";

export const destinations: DestinationItem[] = [
  {
    slug: "shimla",
    name: "Shimla",
    region: "Himachal Pradesh",
    shortDescription: "Colonial charm, pine forests, and cool weather—perfect for a weekend escape.",
    description:
      "Ride up to Shimla with a dedicated chauffeur who understands mountain roads, weather changes, and ideal stopovers. TripMate makes the climb comfortable for families and couples alike.",
    highlights: ["Mall Road evenings", "Kufri day trips", "Hotel-friendly pickups"],
    image: {
      id: "dest-shimla",
      fileName: "tripmate-shimla-destination.webp",
      alt: "Shimla hill station rooftops and pine forests for TripMate taxi trips",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic panoramic view of Shimla rooftops and pine-covered hills at golden hour, cinematic travel destination photography, ultra HD, no text",
      negativePrompt: "cartoon, watermark, overcrowded tourist montage, text",
    },
  },
  {
    slug: "manali",
    name: "Manali",
    region: "Himachal Pradesh",
    shortDescription: "Adventure valleys, riverside cafes, and snow-season getaways.",
    description:
      "Whether you are heading for Solang adventures or a quiet riverside stay, our Manali outstation taxis prioritize safe driving, timed breaks, and luggage-friendly vehicles.",
    highlights: ["Solang Valley access", "Old Manali cafes", "Seasonal snow routes"],
    image: {
      id: "dest-manali",
      fileName: "tripmate-manali-destination.webp",
      alt: "Manali valley mountains and river for outstation taxi packages",
      aspectRatio: "4:3",
      prompt:
        "Cinematic photorealistic Manali valley with Beas river and snow-capped peaks, soft daylight, luxury travel mood, ultra detailed landscape",
      negativePrompt: "cartoon, watermark, text, overprocessed HDR",
    },
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    region: "Rajasthan",
    shortDescription: "Pink City forts, bazaars, and heritage hotels in one seamless road trip.",
    description:
      "Explore Amer, City Palace, and local markets with flexible waiting and drop points. Ideal as a one-way or round-trip taxi from Delhi and Gurugram.",
    highlights: ["Amer Fort visits", "Bazaar hops", "Heritage hotel transfers"],
    image: {
      id: "dest-jaipur",
      fileName: "tripmate-jaipur-destination.webp",
      alt: "Jaipur Amer Fort facade glowing in warm afternoon light",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Amer Fort Jaipur exterior in warm afternoon light, rich sandstone textures, travel destination photography, cinematic composition",
      negativePrompt: "cartoon, watermark, text, extreme tourist crowd blur",
    },
  },
  {
    slug: "agra",
    name: "Agra",
    region: "Uttar Pradesh",
    shortDescription: "Sunrise Taj views with reliable same-day or overnight taxi plans.",
    description:
      "Plan a classic Delhi–Agra day trip or an overnight heritage stay. Our chauffeurs manage early starts, parking guidance, and comfortable return journeys.",
    highlights: ["Taj Mahal sunrise", "Same-day return options", "Family-friendly pacing"],
    image: {
      id: "dest-agra",
      fileName: "tripmate-agra-taj-destination.webp",
      alt: "Taj Mahal at soft sunrise for Agra taxi day trips",
      aspectRatio: "4:3",
      prompt:
        "Ultra-realistic Taj Mahal at soft sunrise with gentle mist, serene composition, premium travel photography, natural colors, no people in foreground",
      negativePrompt: "cartoon, watermark, text, oversaturated sky",
    },
  },
  {
    slug: "rishikesh",
    name: "Rishikesh",
    region: "Uttarakhand",
    shortDescription: "Yoga capital energy, Ganga aarti evenings, and riverside calm.",
    description:
      "From spiritual retreats to adventure weekends, TripMate connects you to Rishikesh with dependable outstation taxis and flexible hotel drop points.",
    highlights: ["Laxman Jhula area", "Ganga aarti timing", "Retreat transfers"],
    image: {
      id: "dest-rishikesh",
      fileName: "tripmate-rishikesh-destination.webp",
      alt: "Rishikesh Ganga river and bridges at blue hour",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Rishikesh riverside at blue hour with softly lit bridge and hills, peaceful spiritual travel mood, cinematic lighting",
      negativePrompt: "cartoon, watermark, text, heavy crowd chaos",
    },
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    region: "Punjab & Haryana",
    shortDescription: "Planned-city convenience and a gateway to Himachal destinations.",
    description:
      "Use Chandigarh as a meeting point, airport connection, or launchpad for Shimla and Manali routes. Clean vehicles and punctual pickups are standard.",
    highlights: ["City transfers", "Hill gateway routes", "Corporate travel"],
    image: {
      id: "dest-chandigarh",
      fileName: "tripmate-chandigarh-destination.webp",
      alt: "Chandigarh city gardens and avenues for taxi transfers",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Chandigarh landscaped avenue with modern architecture and soft daylight, clean planned city aesthetic, travel photography",
      negativePrompt: "cartoon, watermark, text, polluted smog look",
    },
  },
];

export function getDestinationBySlug(slug: string) {
  return destinations.find((item) => item.slug === slug);
}
