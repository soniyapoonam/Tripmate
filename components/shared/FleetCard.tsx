import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { VisualFrame } from "@/components/shared/VisualFrame";
import type { FleetItem } from "@/content/types";
import { ROUTES } from "@/constants/routes";

export function FleetCard({ vehicle }: { vehicle: FleetItem }) {
  return (
    <Card hoverable padding="none" className="group/card flex h-full flex-col overflow-hidden">
      <VisualFrame
        image={vehicle.image}
        className="aspect-[4/3] min-h-0 rounded-none"
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Badge className="mb-3 w-fit">{vehicle.category}</Badge>
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-heading sm:text-[22px]">
          {vehicle.name}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-paragraph">{vehicle.bestFor}</p>
        <ul className="mb-5 space-y-1.5 text-sm text-paragraph">
          <li className="flex items-center justify-between gap-3 border-b border-border/60 py-1.5">
            <span className="text-paragraph/80">Passengers</span>
            <span className="font-medium text-heading">{vehicle.passengers}</span>
          </li>
          <li className="flex items-center justify-between gap-3 py-1.5">
            <span className="text-paragraph/80">Luggage</span>
            <span className="font-medium text-heading">{vehicle.luggage}</span>
          </li>
        </ul>
        <Link
          href={`${ROUTES.fleet}#${vehicle.slug}`}
          className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-primary transition-ui hover:underline"
        >
          View fleet details
        </Link>
      </div>
    </Card>
  );
}
