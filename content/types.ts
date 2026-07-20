export interface SeoMeta {
  title: string;
  description: string;
}

/**
 * AI / SEO image slot metadata.
 * Prepare every marketing visual before generating assets.
 */
export interface ImagePrompt {
  id: string;
  /** Display name for production asset pipeline */
  name?: string;
  fileName: string;
  /** SEO-optimized filename (defaults to fileName) */
  seoFileName?: string;
  /** Recommended pixel size, e.g. "1920x1080" */
  resolution?: string;
  /** Local public path when a real asset is available */
  src?: string;
  alt: string;
  aspectRatio: string;
  /** Prompt reference ID for AI generation (defaults to id) */
  promptId?: string;
  prompt: string;
  negativePrompt: string;
}

/** Flat registry entry used by the AI asset pipeline */
export interface ImageAssetSlot extends ImagePrompt {
  name: string;
  seoFileName: string;
  resolution: string;
  promptId: string;
  category:
    | "homepage"
    | "fleet"
    | "services"
    | "about"
    | "destinations"
    | "testimonials"
    | "contact"
    | "blog"
    | "tours"
    | "open-graph"
    | "twitter"
    | "icons"
    | "favicon";
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  icon: string;
  image: ImagePrompt;
}

export interface FleetItem {
  slug: string;
  name: string;
  category: string;
  passengers: string;
  luggage: string;
  features: string[];
  bestFor: string;
  image: ImagePrompt;
}

export interface DestinationItem {
  slug: string;
  name: string;
  region: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: ImagePrompt;
}

export interface TourPackage {
  slug: string;
  title: string;
  duration: string;
  priceFrom: string;
  destination: string;
  summary: string;
  inclusions: string[];
  image: ImagePrompt;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  /** Sanitized HTML body preserved from the live TripMate blog */
  htmlContent: string;
  image: ImagePrompt;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  trip: string;
  /** Optional portrait slot for future AI assets */
  image?: ImagePrompt;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
