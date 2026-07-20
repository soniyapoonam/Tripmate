import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p className="inline-flex rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-section-heading font-bold tracking-tight text-heading text-balance">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-base leading-relaxed text-paragraph md:text-lg text-pretty">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
