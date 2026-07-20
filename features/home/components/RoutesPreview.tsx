import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { trendingRoutes } from "@/content/stats";
import { ROUTES } from "@/constants/routes";

const popularCorridorRoutes = trendingRoutes.filter(
  (route) => route.slug !== "delhi-to-chandigarh",
);

export function RoutesPreview() {
  return (
    <section className="bg-section section-y">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Trending One Way Routes"
            title="Popular corridors travelers book every week"
            description="Starting fares shown for guidance. Final quotes depend on vehicle category, date, and inclusions."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="grid gap-4 md:grid-cols-2">
          {popularCorridorRoutes.map((route, index) => (
            <FadeIn key={route.id} delay={index * 0.05} className="h-full">
              <Card hoverable className="flex h-full flex-col gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-heading">
                    {route.pickup} → {route.destination}
                  </h3>
                  <p className="mt-1 text-sm text-paragraph">
                    Approx. {route.distance} · From {route.fareFrom}
                  </p>
                </div>
                <div className="mt-auto flex items-center gap-3">
                  <Link
                    href={`${ROUTES.routes}/${route.slug}`}
                    className="text-sm font-semibold text-secondary hover:text-primary"
                  >
                    Details
                  </Link>
                  <BookNowButton size="sm">Book Now</BookNowButton>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
