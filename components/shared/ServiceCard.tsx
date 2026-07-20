import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { VisualFrame } from "@/components/shared/VisualFrame";
import type { ServiceItem } from "@/content/types";
import { getIcon } from "@/lib/icons";
import { ROUTES } from "@/constants/routes";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = getIcon(service.icon);

  return (
    <Card hoverable padding="none" className="flex h-full flex-col overflow-hidden">
      <VisualFrame image={service.image} className="aspect-[16/10] min-h-0 rounded-none" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 inline-flex size-11 items-center justify-center rounded-[14px] bg-primary/10 text-primary transition-ui group-hover:bg-primary/15">
          <Icon className="size-5" aria-hidden />
        </div>
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-heading sm:text-[22px]">
          {service.title}
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-paragraph">{service.shortDescription}</p>
        <Link
          href={`${ROUTES.services}/${service.slug}`}
          className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-ui hover:gap-3"
        >
          View details <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}
