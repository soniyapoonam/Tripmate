import Image from "next/image";

import type { ImagePrompt } from "@/content/types";
import { enrichImagePrompt } from "@/content/image-assets";
import { cn } from "@/utils/cn";

/** Tiny neutral blur so next/image can use blur placeholder before assets exist */
const BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAGfAP/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAQUCf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQMBAT8Bf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQIBAT8Bf//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEABj8Cf//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAT8hf//Z";

function aspectToCss(aspectRatio: string): string | undefined {
  const [w, h] = aspectRatio.split(":").map(Number);
  if (!w || !h || Number.isNaN(w) || Number.isNaN(h)) return undefined;
  return `${w} / ${h}`;
}

export interface OptimizedImageProps {
  image: ImagePrompt;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  overlay?: boolean;
}

/**
 * Production-ready image wrapper:
 * - next/image when src exists
 * - lazy loading + blur placeholder
 * - AI/SEO metadata attributes for the asset pipeline
 */
export function OptimizedImage({
  image,
  className,
  imgClassName,
  priority = false,
  fill = true,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  overlay = false,
}: OptimizedImageProps) {
  const meta = enrichImagePrompt(image);
  const src = image.src;

  if (!src) return null;

  return (
    <figure
      className={cn("relative overflow-hidden", className)}
      data-ai-file={meta.seoFileName}
      data-ai-prompt-id={meta.promptId}
      data-ai-name={meta.name}
      data-ai-resolution={meta.resolution}
      data-ai-aspect={meta.aspectRatio}
      style={fill ? undefined : { aspectRatio: aspectToCss(meta.aspectRatio) }}
    >
      <Image
        src={src}
        alt={meta.alt}
        fill={fill}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        sizes={sizes}
        className={cn("object-cover transition-transform duration-500 ease-out", imgClassName)}
      />
      {overlay ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,.05) 0%, rgba(0,0,0,.45) 100%)",
          }}
          aria-hidden
        />
      ) : null}
    </figure>
  );
}
