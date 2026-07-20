import type { ImagePrompt } from "@/content/types";
import { enrichImagePrompt } from "@/content/image-assets";
import { OptimizedImage } from "@/components/shared/OptimizedImage";
import { cn } from "@/utils/cn";

const scenes = [
  {
    sky: "from-[#1a2332] via-[#3d4f63] to-[#EE560B]",
    accent: "rgba(255,158,93,.45)",
  },
  {
    sky: "from-[#0f172a] via-[#425365] to-[#FF7A2F]",
    accent: "rgba(238,86,11,.4)",
  },
  {
    sky: "from-[#243447] via-[#5a4638] to-[#EE560B]",
    accent: "rgba(255,255,255,.2)",
  },
  {
    sky: "from-[#1E293B] via-[#324253] to-[#FF9E5D]",
    accent: "rgba(66,83,101,.55)",
  },
];

function sceneFor(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash += id.charCodeAt(i) * (i + 1);
  return scenes[hash % scenes.length];
}

export interface VisualFrameProps {
  image: ImagePrompt;
  className?: string;
  priority?: boolean;
  overlay?: boolean;
  caption?: boolean;
}

/**
 * Premium travel-themed visual frame used until final AI assets are produced.
 * Keeps SEO filename, alt text, resolution, and prompt metadata for the asset pipeline.
 */
export function VisualFrame({
  image,
  className,
  priority = false,
  overlay = true,
  caption = false,
}: VisualFrameProps) {
  const meta = enrichImagePrompt(image);
  const scene = sceneFor(image.id);

  if (image.src) {
    return (
      <div
        className={cn(
          "group relative overflow-hidden rounded-[var(--radius-image)] shadow-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-large",
          className,
        )}
      >
        <OptimizedImage
          image={image}
          priority={priority}
          overlay={overlay}
          className="h-full min-h-[220px] w-full"
          imgClassName="group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        />
        {caption ? (
          <figcaption className="absolute right-0 bottom-0 left-0 z-[1] p-5 md:p-6">
            <p className="text-sm font-semibold text-white drop-shadow-sm md:text-base">
              {meta.alt}
            </p>
          </figcaption>
        ) : null}
      </div>
    );
  }

  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-image)] shadow-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-large",
        className,
      )}
      data-ai-file={meta.seoFileName}
      data-ai-prompt-id={meta.promptId}
      data-ai-name={meta.name}
      data-ai-resolution={meta.resolution}
      data-ai-aspect={meta.aspectRatio}
      title={meta.prompt}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br", scene.sky)} aria-hidden />

      <div
        className="absolute inset-0 opacity-50 transition-transform duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `radial-gradient(circle at 18% 22%, ${scene.accent}, transparent 42%), radial-gradient(circle at 82% 78%, rgba(255,255,255,.18), transparent 38%)`,
        }}
        aria-hidden
      />

      <svg
        className="absolute right-0 bottom-0 left-0 h-[42%] w-full opacity-40"
        viewBox="0 0 800 220"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0 180 L90 120 L160 150 L260 70 L340 130 L430 40 L520 110 L610 65 L700 125 L800 90 L800 220 L0 220 Z"
          fill="rgba(0,0,0,.35)"
        />
        <path
          d="M0 200 L120 150 L220 175 L320 120 L420 160 L540 100 L650 145 L800 120 L800 220 L0 220 Z"
          fill="rgba(0,0,0,.28)"
        />
      </svg>

      <div
        className="absolute right-6 bottom-8 left-6 h-1.5 overflow-hidden rounded-full bg-primary/90"
        aria-hidden
      >
        <div
          className="h-full w-full opacity-80"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 10px, rgba(0,0,0,.45) 10px 16px)",
          }}
        />
      </div>

      {overlay ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,.15) 0%, rgba(0,0,0,.55) 100%)",
          }}
          aria-hidden
        />
      ) : null}

      <div className="relative flex h-full min-h-[220px] items-end p-5 md:p-6">
        <figcaption className="max-w-md">
          <p className="text-sm font-semibold text-white drop-shadow-sm md:text-base">
            {meta.alt}
          </p>
          {caption ? (
            <p className="mt-1 text-xs text-white/70">
              {meta.resolution} · {meta.aspectRatio} · {meta.seoFileName}
            </p>
          ) : null}
        </figcaption>
      </div>
      <span className="sr-only">{meta.alt}</span>
    </figure>
  );
}
