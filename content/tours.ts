import type { TourPackage } from "@/content/types";

export const tourPackages: TourPackage[] = [
  {
    slug: "delhi-agra-same-day",
    title: "Delhi to Agra Same-Day Heritage Trip",
    duration: "1 Day",
    priceFrom: "₹4,999",
    destination: "Agra",
    summary:
      "Leave early, experience the Taj Mahal and key Agra highlights, and return the same evening in a comfortable chauffeur-driven vehicle.",
    inclusions: ["AC vehicle", "Experienced chauffeur", "Toll & parking assistance", "Flexible photo stops"],
    image: {
      id: "tour-agra",
      fileName: "tripmate-delhi-agra-day-tour.webp",
      alt: "Same-day Delhi to Agra heritage tour by taxi",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic travel scene near Taj Mahal gardens with a premium taxi subtly in background, soft sunrise light, elegant tourism photography",
      negativePrompt: "cartoon, watermark, text, crowded selfie chaos",
    },
  },
  {
    slug: "shimla-manali-getaway",
    title: "Shimla & Manali Hill Escape",
    duration: "5 Days / 4 Nights",
    priceFrom: "₹18,999",
    destination: "Shimla · Manali",
    summary:
      "A classic Himachal circuit with paced driving days, scenic stopovers, and a dedicated vehicle for your group throughout the journey.",
    inclusions: ["Dedicated vehicle", "Hill-experienced driver", "Hotel pickup support", "Custom sightseeing flow"],
    image: {
      id: "tour-himachal",
      fileName: "tripmate-shimla-manali-tour-package.webp",
      alt: "Shimla Manali hill escape tour package with TripMate",
      aspectRatio: "4:3",
      prompt:
        "Cinematic mountain road trip photograph with luxury SUV and snow-kissed peaks, Himachal Pradesh, golden hour, ultra-realistic travel campaign style",
      negativePrompt: "cartoon, watermark, text, dangerous driving depiction",
    },
  },
  {
    slug: "golden-triangle-express",
    title: "Golden Triangle Express",
    duration: "3 Days / 2 Nights",
    priceFrom: "₹14,499",
    destination: "Delhi · Agra · Jaipur",
    summary:
      "Cover India’s iconic Golden Triangle with hotel-friendly schedules, heritage sightseeing windows, and a single trusted chauffeur.",
    inclusions: ["Intercity transfers", "Local waiting support", "Itinerary pacing", "Family & couple friendly"],
    image: {
      id: "tour-triangle",
      fileName: "tripmate-golden-triangle-tour.webp",
      alt: "Golden Triangle Delhi Agra Jaipur chauffeur tour",
      aspectRatio: "4:3",
      prompt:
        "Elegant photorealistic collage-like single frame of Rajasthan/UP heritage architecture with premium taxi in soft focus foreground, warm luxury travel grade",
      negativePrompt: "cartoon, watermark, heavy text labels, collage borders",
    },
  },
  {
    slug: "rishikesh-haridwar-retreat",
    title: "Rishikesh & Haridwar Spiritual Circuit",
    duration: "2 Days / 1 Night",
    priceFrom: "₹8,499",
    destination: "Rishikesh · Haridwar",
    summary:
      "Attend Ganga aarti, visit sacred ghats, and move between retreats with calm, respectful pacing and reliable road support.",
    inclusions: ["AC taxi", "Temple/ghat drop points", "Evening aarti timing help", "Return transfer"],
    image: {
      id: "tour-spiritual",
      fileName: "tripmate-rishikesh-haridwar-tour.webp",
      alt: "Rishikesh Haridwar spiritual circuit tour by taxi",
      aspectRatio: "4:3",
      prompt:
        "Photorealistic Ganga aarti evening glow with diyas and soft bokeh lights, peaceful spiritual atmosphere, premium travel storytelling, no readable text",
      negativePrompt: "cartoon, watermark, text boards, harsh flash",
    },
  },
];

export function getTourBySlug(slug: string) {
  return tourPackages.find((tour) => tour.slug === slug);
}
