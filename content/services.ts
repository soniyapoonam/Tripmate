import type { ServiceItem } from "@/content/types";

export const services: ServiceItem[] = [
  {
    slug: "one-way-taxi",
    title: "One Way Taxi",
    shortDescription: "Pay for the journey you need—ideal for city-to-city drops across North India.",
    description:
      "TripMate one-way taxi service is built for travelers who need a direct, comfortable ride without paying for a return fare. Whether you are heading from Delhi to Jaipur, Chandigarh to Shimla, or any popular North India corridor, our chauffeurs plan efficient routes and keep you updated throughout the trip.",
    features: ["No return fare", "Highway-ready vehicles", "Door-to-door pickup", "Transparent per-km pricing"],
    icon: "ArrowRightLeft",
    image: {
      id: "service-one-way",
      fileName: "tripmate-one-way-taxi-delhi-jaipur.webp",
      alt: "One way taxi on open North India highway at sunrise",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic luxury sedan on open Indian highway at sunrise, soft mist, empty scenic road, premium taxi branding feel without logos, cinematic travel photography",
      negativePrompt: "cartoon, watermark, text, traffic jam, dirty car",
    },
  },
  {
    slug: "round-trip",
    title: "Round Trip Taxi",
    shortDescription: "Go and return with the same trusted driver and a predictable total fare.",
    description:
      "Choose round trip when you want continuity, luggage convenience, and a dedicated chauffeur for the entire itinerary. Perfect for weddings, weekend getaways, and business visits where timing and reliability matter.",
    features: ["Same driver both ways", "Flexible waiting options", "Itinerary friendly", "Best for multi-stop days"],
    icon: "RefreshCw",
    image: {
      id: "service-round-trip",
      fileName: "tripmate-round-trip-taxi-service.webp",
      alt: "Round trip taxi waiting outside a heritage hotel",
      aspectRatio: "4:3",
      prompt:
        "Ultra-realistic photo of a premium SUV waiting outside a North Indian heritage hotel courtyard, warm afternoon light, polished vehicle, luxury travel mood",
      negativePrompt: "cartoon, watermark, text, cluttered parking",
    },
  },
  {
    slug: "airport-transfer",
    title: "Airport Transfer",
    shortDescription: "Flight-aware pickups and drop-offs with meet-and-greet support.",
    description:
      "Our airport transfer service tracks your flight window, assists with luggage, and gets you to the terminal or hotel without stress. Available for major airports across the National Capital Region and key North India hubs.",
    features: ["Flight tracking buffer", "Meet & greet option", "24/7 availability", "Fixed route packages"],
    icon: "Plane",
    image: {
      id: "service-airport",
      fileName: "tripmate-airport-taxi-transfer.webp",
      alt: "Airport transfer taxi with luggage assistance at arrivals",
      aspectRatio: "4:3",
      prompt:
        "Cinematic photorealistic airport curb pickup with chauffeur assisting luggage into a premium Innova, soft dusk lights, clean modern airport exterior, India setting",
      negativePrompt: "cartoon, watermark, chaotic crowd close-up, text",
    },
  },
  {
    slug: "corporate-taxi",
    title: "Corporate Taxi",
    shortDescription: "Dependable executive travel for teams, clients, and recurring office routes.",
    description:
      "TripMate corporate taxi solutions support employee commuting, client hospitality, and outstation business travel. Expect punctual chauffeurs, clean vehicles, and documentation-ready invoicing for your finance team.",
    features: ["GST invoices", "Account manager support", "Executive fleet options", "Priority dispatch"],
    icon: "Briefcase",
    image: {
      id: "service-corporate",
      fileName: "tripmate-corporate-executive-taxi.webp",
      alt: "Corporate executive boarding a premium TripMate taxi",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic business traveler boarding a black luxury sedan outside a glass office building, professional chauffeur, soft morning light, premium corporate travel mood",
      negativePrompt: "cartoon, watermark, neon, messy street",
    },
  },
  {
    slug: "outstation-taxi",
    title: "Outstation Taxi",
    shortDescription: "Long-distance comfort for hill stations, pilgrimages, and interstate travel.",
    description:
      "From plains to mountains, our outstation taxi service pairs experienced highway drivers with well-maintained vehicles. Enjoy rest stops, route guidance, and safe night-travel protocols on longer journeys.",
    features: ["Experienced highway drivers", "AC vehicles", "Night travel readiness", "Route guidance"],
    icon: "Map",
    image: {
      id: "service-outstation",
      fileName: "tripmate-outstation-taxi-hills.webp",
      alt: "Outstation taxi ascending a scenic hill road in Himachal",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic SUV climbing a scenic Himachal mountain road with pine trees and soft clouds, golden hour, luxury outstation taxi photography",
      negativePrompt: "cartoon, watermark, text, dangerous cliff exaggeration",
    },
  },
  {
    slug: "local-taxi",
    title: "Local Taxi",
    shortDescription: "Hourly and full-day city packages for shopping, meetings, and family errands.",
    description:
      "Need a car within the city for a few hours or the entire day? TripMate local taxi packages keep a chauffeur on standby so you can move between meetings, markets, hospitals, and events without hunting for rides.",
    features: ["Hourly packages", "Full-day city hire", "Multiple stops", "On-time local drivers"],
    icon: "Building2",
    image: {
      id: "service-local",
      fileName: "tripmate-local-city-taxi.webp",
      alt: "Local city taxi navigating a clean modern North Indian street",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic premium sedan driving through a clean modern North Indian city avenue, soft daylight, shallow depth of field, professional travel photography",
      negativePrompt: "cartoon, watermark, heavy traffic chaos, text",
    },
  },
  {
    slug: "tour-packages",
    title: "Tour Packages",
    shortDescription: "Curated multi-day itineraries with hotel-friendly pickup schedules.",
    description:
      "Explore Shimla, Manali, Agra, Jaipur, Haridwar, and more with chauffeur-driven tour packages designed around comfort and timing. We coordinate daily start times, sightseeing flow, and return logistics.",
    features: ["Custom itineraries", "Sightseeing-friendly pacing", "Family & group options", "Trusted local knowledge"],
    icon: "Compass",
    image: {
      id: "service-tours",
      fileName: "tripmate-tour-package-sightseeing.webp",
      alt: "Tourists with TripMate chauffeur at a North India sightseeing stop",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic family travelers with a professional driver near a famous North India landmark, warm sunlight, premium tour package atmosphere, natural candid style",
      negativePrompt: "cartoon, watermark, overcrowded tourist cliché, text",
    },
  },
  {
    slug: "custom-trips",
    title: "Custom Trips",
    shortDescription: "Tell us your route, dates, and vehicle preference—we build the journey.",
    description:
      "Planning something unique? Share your pickup points, night halts, and passenger count. TripMate designs a custom trip plan with the right vehicle class and a clear fare estimate before you confirm.",
    features: ["Personalized routing", "Multi-city support", "Event & wedding travel", "Flexible vehicle choice"],
    icon: "Sparkles",
    image: {
      id: "service-custom",
      fileName: "tripmate-custom-trip-planning.webp",
      alt: "Custom trip planning with map and premium taxi keys",
      aspectRatio: "4:3",
      prompt:
        "Editorial photorealistic scene of a travel planner reviewing a North India route map beside car keys and a tablet, soft window light, premium consultancy mood",
      negativePrompt: "cartoon, watermark, messy desk chaos, text focus",
    },
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
