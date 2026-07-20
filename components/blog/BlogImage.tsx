import type { ImagePrompt } from "@/content/types";
import { enrichImagePrompt } from "@/content/image-assets";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import { cn } from "@/utils/cn";

const BLOG_OVERLAY =
  "linear-gradient(rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.11) 100%)";

export function BlogImage({
  image,
  className,
  priority = false,
  detail = false,
}: {
  image: ImagePrompt;
  className?: string;
  priority?: boolean;
  /** Blog details featured image sizing */
  detail?: boolean;
}) {
  const meta = enrichImagePrompt(image, { name: image.name, category: "blog" });
  const frameClass = cn(
    "relative overflow-hidden shadow-medium transition-shadow duration-300",
    detail
      ? "h-[260px] rounded-[18px] md:h-[380px] lg:h-[500px]"
      : "group min-h-[190px] rounded-[var(--radius-image)]",
    className,
  );

  if (image.src) {
    return (
      <OptimizedImage
        image={image}
        priority={priority}
        overlay
        className={frameClass}
        imgClassName={
          detail ? undefined : "min-h-[190px] transition-transform duration-500 ease-out group-hover:scale-105"
        }
        sizes={
          detail
            ? "(max-width: 768px) 100vw, 900px"
            : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
        }
      />
    );
  }

  const src = `/images/blog/${meta.seoFileName}`;

  return (
    <figure
      className={frameClass}
      data-ai-file={meta.seoFileName}
      data-ai-prompt-id={meta.promptId}
      data-ai-name={meta.name}
      data-ai-resolution={meta.resolution}
      data-ai-aspect={meta.aspectRatio}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={meta.alt}
        className={cn(
          "h-full w-full object-cover",
          !detail &&
            "min-h-[190px] transition-transform duration-500 ease-out group-hover:scale-105",
        )}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: BLOG_OVERLAY }}
        aria-hidden
      />
    </figure>
  );
}
