import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { VisualFrame } from "@/components/shared/VisualFrame";
import type { DestinationItem } from "@/content/types";
import { ROUTES } from "@/constants/routes";

export function DestinationCard({ destination }: { destination: DestinationItem }) {
  return (
    <Card hoverable padding="none" className="flex h-full flex-col overflow-hidden">
      <div className="relative">
        <VisualFrame image={destination.image} className="aspect-[4/3] min-h-0 rounded-none" />
        <span className="absolute top-3 left-3 z-[1] rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-primary uppercase shadow-soft backdrop-blur-sm">
          {destination.region}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-heading sm:text-[22px]">
          {destination.name}
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-paragraph">
          {destination.shortDescription}
        </p>
        <Link
          href={`${ROUTES.destinations}/${destination.slug}`}
          className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-ui hover:gap-3"
        >
          Explore destination <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}
