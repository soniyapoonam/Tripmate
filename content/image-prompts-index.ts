/**
 * Central export for AI image generation pipeline.
 * Each prompt includes: style direction, lighting/composition intent,
 * negative prompt, aspect ratio, SEO filename, resolution, and alt text.
 */
export { IMAGE_PROMPTS } from "@/content/image-prompts";
export {
  IMAGE_ASSET_REGISTRY,
  enrichImagePrompt,
  getImageAssetById,
  getImageAssetsByCategory,
  resolutionForAspect,
  RESOLUTION_BY_ASPECT,
} from "@/content/image-assets";
export type { ImageAssetSlot, ImagePrompt } from "@/content/types";
export { services } from "@/content/services";
export { fleet } from "@/content/fleet";
export { destinations } from "@/content/destinations";
export { tourPackages } from "@/content/tours";
export { blogPosts } from "@/content/blogs";
