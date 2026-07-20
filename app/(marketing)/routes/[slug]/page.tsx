import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { Container } from "@/components/ui/Container";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { trendingRoutes } from "@/content/stats";
import { ROUTES } from "@/constants/routes";

export function generateStaticParams() {
  return trendingRoutes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const route = trendingRoutes.find((item) => item.slug === slug);
  if (!route) return {};
  return {
    title: `${route.pickup} to ${route.destination} Taxi | TripMate Travels`,
    description: `Book a comfortable taxi from ${route.pickup} to ${route.destination}. Approx. ${route.distance}, fares from ${route.fareFrom}.`,
  };
}

export default async function RouteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = trendingRoutes.find((item) => item.slug === slug);
  if (!route) notFound();

  return (
    <>
      <section className="bg-section py-12 md:py-16">
        <Container className="max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Routes", href: ROUTES.routes },
              { label: `${route.pickup} to ${route.destination}` },
            ]}
          />
          <h1 className="text-desktop-heading mt-6 mb-4 font-bold text-heading">
            {route.pickup} to {route.destination} Taxi
          </h1>
          <p className="mb-6 text-lg text-paragraph">
            Travel approximately {route.distance} with a TripMate chauffeur. Indicative fares start
            from {route.fareFrom} depending on vehicle category and travel date.
          </p>
          <p className="mb-8 text-paragraph">
            Ideal for families, couples, and business travelers who want a direct, comfortable
            one-way or round-trip option without the stress of self-driving. Confirm your preferred
            vehicle—sedan, SUV, or Innova Crysta—and we will share a clear quote.
          </p>
          <BookNowButton>Book this route</BookNowButton>
        </Container>
      </section>
      <CtaBanner title={`Get a tailored quote for ${route.pickup} → ${route.destination}`} />
    </>
  );
}
