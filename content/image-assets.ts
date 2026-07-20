import type { ImageAssetSlot, ImagePrompt } from "@/content/types";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { fleet } from "@/content/fleet";
import { destinations } from "@/content/destinations";
import { services } from "@/content/services";
import { tourPackages } from "@/content/tours";
import { blogPosts } from "@/content/blogs";

/** Recommended resolution by aspect ratio */
export const RESOLUTION_BY_ASPECT: Record<string, string> = {
  "16:9": "1920x1080",
  "4:3": "1600x1200",
  "3:2": "1800x1200",
  "1:1": "1200x1200",
  "21:9": "2560x1080",
  "9:16": "1080x1920",
};

export function resolutionForAspect(aspectRatio: string): string {
  return RESOLUTION_BY_ASPECT[aspectRatio] ?? "1920x1080";
}

/** Enrich any ImagePrompt with pipeline-ready defaults (non-destructive). */
export function enrichImagePrompt(
  image: ImagePrompt,
  extras?: Partial<Pick<ImageAssetSlot, "name" | "category">>,
): ImageAssetSlot {
  const seoFileName = image.seoFileName ?? image.fileName;
  const name =
    extras?.name ??
    image.name ??
    image.alt.slice(0, 72) ??
    image.id;
  return {
    ...image,
    name,
    seoFileName,
    resolution: image.resolution ?? resolutionForAspect(image.aspectRatio),
    promptId: image.promptId ?? image.id,
    category: extras?.category ?? "homepage",
  };
}

function fromPrompt(
  key: keyof typeof IMAGE_PROMPTS,
  name: string,
  category: ImageAssetSlot["category"],
): ImageAssetSlot {
  return enrichImagePrompt(IMAGE_PROMPTS[key], { name, category });
}

/** Social / brand slots not yet wired into page content */
const SOCIAL_AND_ICON_SLOTS: ImageAssetSlot[] = [
  {
    id: "og-default",
    name: "Open Graph Default",
    fileName: "tripmate-og-default.webp",
    seoFileName: "tripmate-og-default.webp",
    resolution: "1200x630",
    aspectRatio: "1.91:1",
    alt: "TripMate Travels — premium taxi from Chandigarh across North India",
    promptId: "og_01",
    category: "open-graph",
    prompt:
      "Premium travel brand social preview: polished Innova Crysta on Himalayan foothill road at golden hour, clean space for logo, photorealistic, 1200x630 crop friendly",
    negativePrompt: "cartoon, watermark, cluttered text, low resolution",
  },
  {
    id: "twitter-default",
    name: "Twitter Card Default",
    fileName: "tripmate-twitter-card.webp",
    seoFileName: "tripmate-twitter-card.webp",
    resolution: "1200x600",
    aspectRatio: "2:1",
    alt: "TripMate Travels taxi service social preview",
    promptId: "twitter_01",
    category: "twitter",
    prompt:
      "Wide cinematic travel photo for Twitter card — luxury taxi, soft mountains, brand-ready negative space, photorealistic",
    negativePrompt: "cartoon, watermark, busy collage",
  },
  {
    id: "favicon",
    name: "Favicon",
    fileName: "favicon.ico",
    seoFileName: "favicon.ico",
    resolution: "32x32",
    aspectRatio: "1:1",
    alt: "TripMate Travels favicon",
    promptId: "favicon_01",
    category: "favicon",
    prompt: "Simple geometric TM monogram mark, orange (#EE560B) on white, flat vector, crisp edges",
    negativePrompt: "photorealistic, busy detail, gradients overload",
  },
  {
    id: "apple-touch-icon",
    name: "Apple Touch Icon",
    fileName: "apple-touch-icon.png",
    seoFileName: "apple-touch-icon.png",
    resolution: "180x180",
    aspectRatio: "1:1",
    alt: "TripMate Travels app icon",
    promptId: "icon_01",
    category: "icons",
    prompt: "App icon: rounded square, TripMate orange mark, clean travel brand, high contrast",
    negativePrompt: "photo, noise, watermark",
  },
  {
    id: "pwa-icon-192",
    name: "PWA Icon 192",
    fileName: "icon-192.png",
    seoFileName: "icon-192.png",
    resolution: "192x192",
    aspectRatio: "1:1",
    alt: "TripMate PWA icon 192",
    promptId: "icon_192",
    category: "icons",
    prompt: "PWA icon 192px — TripMate orange monogram, flat, centered",
    negativePrompt: "photo, text overflow",
  },
  {
    id: "pwa-icon-512",
    name: "PWA Icon 512",
    fileName: "icon-512.png",
    seoFileName: "icon-512.png",
    resolution: "512x512",
    aspectRatio: "1:1",
    alt: "TripMate PWA icon 512",
    promptId: "icon_512",
    category: "icons",
    prompt: "PWA icon 512px — TripMate orange monogram, flat, centered, sharp",
    negativePrompt: "photo, noise",
  },
];

const TESTIMONIAL_SLOTS: ImageAssetSlot[] = [
  {
    id: "testimonial-ananya",
    name: "Testimonial Portrait — Ananya",
    fileName: "tripmate-testimonial-ananya.webp",
    seoFileName: "tripmate-testimonial-ananya.webp",
    resolution: "600x600",
    aspectRatio: "1:1",
    alt: "Happy TripMate customer Ananya after Shimla trip",
    promptId: "testimonial_01",
    category: "testimonials",
    prompt:
      "Natural portrait of a smiling Indian woman traveler outdoors, soft daylight, authentic testimonial photo mood, shallow depth of field",
    negativePrompt: "stock smile exaggeration, watermark, studio backdrop",
  },
  {
    id: "testimonial-rohit",
    name: "Testimonial Portrait — Rohit",
    fileName: "tripmate-testimonial-rohit.webp",
    seoFileName: "tripmate-testimonial-rohit.webp",
    resolution: "600x600",
    aspectRatio: "1:1",
    alt: "Business traveler Rohit using TripMate airport transfer",
    promptId: "testimonial_02",
    category: "testimonials",
    prompt:
      "Natural portrait of an Indian businessman near airport curb, warm morning light, trustworthy travel brand feel",
    negativePrompt: "cartoon, watermark, harsh flash",
  },
  {
    id: "testimonial-neha-kabir",
    name: "Testimonial Portrait — Neha & Kabir",
    fileName: "tripmate-testimonial-neha-kabir.webp",
    seoFileName: "tripmate-testimonial-neha-kabir.webp",
    resolution: "600x600",
    aspectRatio: "1:1",
    alt: "Couple travelers who booked TripMate for Jaipur weekend",
    promptId: "testimonial_03",
    category: "testimonials",
    prompt:
      "Candid couple portrait on a heritage street, soft daylight, premium travel mood, photorealistic",
    negativePrompt: "cartoon, watermark, posed stock cliché",
  },
  {
    id: "testimonial-vikram",
    name: "Testimonial Portrait — Vikram",
    fileName: "tripmate-testimonial-vikram.webp",
    seoFileName: "tripmate-testimonial-vikram.webp",
    resolution: "600x600",
    aspectRatio: "1:1",
    alt: "Traveler Vikram after Manali outstation trip with TripMate",
    promptId: "testimonial_04",
    category: "testimonials",
    prompt:
      "Natural portrait of an Indian man traveler with mountain backdrop softly blurred, confident relaxed expression",
    negativePrompt: "cartoon, watermark, oversharpened",
  },
];

const ABOUT_EXTRA: ImageAssetSlot[] = [
  {
    id: "about-timeline",
    name: "About Timeline Visual",
    fileName: "tripmate-about-journey-timeline.webp",
    seoFileName: "tripmate-about-journey-timeline.webp",
    resolution: "1600x1200",
    aspectRatio: "4:3",
    alt: "TripMate Travels journey and growth across North India",
    promptId: "about_02",
    category: "about",
    prompt:
      "Editorial collage-style photorealistic collage of North India roads, fleet, and smiling drivers — premium brand timeline mood",
    negativePrompt: "messy collage, watermark, text labels",
  },
  {
    id: "about-trust",
    name: "About Trust Section",
    fileName: "tripmate-trusted-chauffeur-handshake.webp",
    seoFileName: "tripmate-trusted-chauffeur-handshake.webp",
    resolution: "1600x1200",
    aspectRatio: "4:3",
    alt: "Trusted TripMate chauffeur greeting guests",
    promptId: "about_03",
    category: "about",
    prompt:
      "Photorealistic handshake between chauffeur and guest beside luxury sedan, warm hotel entrance light, trust and hospitality",
    negativePrompt: "cartoon, watermark, chaotic lobby",
  },
];

const CONTACT_EXTRA: ImageAssetSlot[] = [
  {
    id: "contact-office",
    name: "Contact Office Card",
    fileName: "tripmate-chandigarh-office.webp",
    seoFileName: "tripmate-chandigarh-office.webp",
    resolution: "1600x1200",
    aspectRatio: "4:3",
    alt: "TripMate Travels Chandigarh office exterior",
    promptId: "contact_02",
    category: "contact",
    prompt:
      "Modern travel company office exterior in Chandigarh, soft daylight, clean facade, premium hospitality brand feel",
    negativePrompt: "cartoon, cluttered street, watermark",
  },
  {
    id: "contact-map",
    name: "Contact Map Section",
    fileName: "tripmate-service-map-north-india.webp",
    seoFileName: "tripmate-service-map-north-india.webp",
    resolution: "1920x1080",
    aspectRatio: "16:9",
    alt: "Illustrated map of TripMate service routes across North India",
    promptId: "contact_03",
    category: "contact",
    prompt:
      "Elegant stylized map of North India highlighting Chandigarh hub routes to Shimla Manali Delhi Amritsar, premium travel brand aesthetic",
    negativePrompt: "cluttered labels, low contrast, watermark",
  },
];

/**
 * Master AI / SEO image asset registry.
 * Does not generate images — prepares every slot for production assets.
 */
export const IMAGE_ASSET_REGISTRY: ImageAssetSlot[] = [
  fromPrompt("heroHome", "Hero Premium Taxi Chandigarh", "homepage"),
  fromPrompt("about", "About Team / Driver Welcome", "about"),
  fromPrompt("servicesBanner", "Services Banner", "services"),
  fromPrompt("fleetBanner", "Fleet Banner", "fleet"),
  fromPrompt("destinationsBanner", "Destinations Banner", "destinations"),
  fromPrompt("toursBanner", "Tours Banner", "tours"),
  fromPrompt("blogBanner", "Blog Banner", "blog"),
  fromPrompt("faqBanner", "FAQ Banner", "homepage"),
  fromPrompt("contactBanner", "Contact Banner", "contact"),
  ...ABOUT_EXTRA,
  ...CONTACT_EXTRA,
  ...TESTIMONIAL_SLOTS,
  ...SOCIAL_AND_ICON_SLOTS,
  ...fleet.map((item) =>
    enrichImagePrompt(item.image, { name: `Fleet — ${item.name}`, category: "fleet" }),
  ),
  ...services.map((item) =>
    enrichImagePrompt(item.image, { name: `Service — ${item.title}`, category: "services" }),
  ),
  ...destinations.map((item) =>
    enrichImagePrompt(item.image, {
      name: `Destination — ${item.name}`,
      category: "destinations",
    }),
  ),
  ...tourPackages.map((item) =>
    enrichImagePrompt(item.image, { name: `Tour — ${item.title}`, category: "tours" }),
  ),
  ...blogPosts.map((item) =>
    enrichImagePrompt(item.image, { name: `Blog — ${item.title}`, category: "blog" }),
  ),
];

export function getImageAssetById(id: string): ImageAssetSlot | undefined {
  return IMAGE_ASSET_REGISTRY.find((slot) => slot.id === id || slot.promptId === id);
}

export function getImageAssetsByCategory(
  category: ImageAssetSlot["category"],
): ImageAssetSlot[] {
  return IMAGE_ASSET_REGISTRY.filter((slot) => slot.category === category);
}
