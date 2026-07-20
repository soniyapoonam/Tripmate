import { IMAGE_PROMPTS } from "@/content/image-prompts";

export const company = {
  name: "TripMate Travels",
  tagline: "Top-Notch Taxi Service in North India",
  mission:
    "To make every road journey across North India feel premium, predictable, and personally cared for—from the first quote to the final drop.",
  vision:
    "To become the most trusted chauffeur-driven travel partner for families, corporate teams, and explorers moving through North India.",
  story:
    "TripMate Travels was built for travelers who want more than a random cab. We combine well-maintained vehicles, courteous chauffeurs, and transparent pricing so your airport run, outstation escape, or multi-day tour starts with confidence. Our focus is simple: arrive on time, travel comfortably, and communicate clearly.",
  values: [
    {
      title: "Reliability",
      description: "On-time pickups and honest ETAs—because your plans should not wait on guesswork.",
    },
    {
      title: "Care",
      description: "Clean cabins, thoughtful driving, and support that treats every passenger like a guest.",
    },
    {
      title: "Clarity",
      description: "Straightforward fares and inclusions explained before you confirm the trip.",
    },
    {
      title: "Safety",
      description: "Route-aware chauffeurs and passenger-first decisions on highways and hills.",
    },
  ],
  aboutImage: IMAGE_PROMPTS.about,
};

export const businessHours = [
  { day: "Monday – Sunday", hours: "24 hours open for bookings" },
  { day: "Airport Transfers", hours: "Round-the-clock dispatch" },
  { day: "Support Desk", hours: "Always available on call & WhatsApp" },
];
