import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { VisualFrame } from "@/components/shared/VisualFrame";
import type { ImagePrompt } from "@/content/types";
import { cn } from "@/utils/cn";

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  image: ImagePrompt;
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  actions,
  breadcrumbs,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("section-glow relative overflow-hidden bg-section pb-14 pt-10 md:pb-20 md:pt-14", className)}>
      <Container>
        {breadcrumbs ? <div className="mb-6 text-sm text-paragraph">{breadcrumbs}</div> : null}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            {eyebrow ? (
              <p className="mb-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-desktop-heading mb-5 font-bold tracking-tight text-heading">
              {title}
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-paragraph">{description}</p>
            {actions}
          </div>
          <VisualFrame image={image} className="min-h-[300px] md:min-h-[380px]" />
        </div>
      </Container>
    </section>
  );
}
