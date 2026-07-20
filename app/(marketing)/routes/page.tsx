import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { trendingRoutes } from "@/content/stats";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Popular Taxi Routes in North India | TripMate Travels",
  description:
    "Explore trending one-way taxi routes including Delhi to Jaipur, Agra, Shimla and Chandigarh to Manali with TripMate Travels.",
};

export default function RoutesPage() {
  return (
    <>
      <section className="bg-section py-12 md:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Routes" }]} />
          <FadeIn>
            <h1 className="text-desktop-heading mt-6 mb-4 font-bold text-heading">
              Trending taxi routes
            </h1>
            <p className="max-w-2xl text-lg text-paragraph">
              High-demand corridors with indicative starting fares. Final quotes vary by vehicle,
              date, and inclusions.
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="grid gap-4 md:grid-cols-2">
          {trendingRoutes.map((route, index) => (
            <FadeIn key={route.id} delay={index * 0.05}>
              <Card className="flex h-full flex-col justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-heading">
                    {route.pickup} to {route.destination}
                  </h2>
                  <p className="mt-2 text-paragraph">
                    Approx. {route.distance} · From {route.fareFrom}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Link
                    href={`${ROUTES.routes}/${route.slug}`}
                    className="text-sm font-semibold text-secondary hover:text-primary"
                  >
                    View details
                  </Link>
                  <BookNowButton size="sm">Book Now</BookNowButton>
                </div>
              </Card>
            </FadeIn>
          ))}
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
