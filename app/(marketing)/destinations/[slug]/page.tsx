import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { destinations, getDestinationBySlug } from "@/content/destinations";
import { ROUTES } from "@/constants/routes";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) return {};
  return {
    title: `${destination.name} Taxi & Tours | TripMate Travels`,
    description: destination.shortDescription,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  return (
    <>
      <section className="bg-section py-12 md:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Destinations", href: ROUTES.destinations },
              { label: destination.name },
            ]}
          />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <FadeIn>
              <p className="mb-3 text-sm font-semibold tracking-wide text-primary uppercase">
                {destination.region}
              </p>
              <h1 className="text-desktop-heading mb-4 font-bold text-heading">
                {destination.name}
              </h1>
              <p className="mb-6 text-lg text-paragraph">{destination.description}</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {destination.highlights.map((highlight) => (
                  <Badge key={highlight} variant="secondary">
                    {highlight}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <BookNowButton>Book Taxi to {destination.name}</BookNowButton>
                <ButtonLink href={ROUTES.tours} variant="outline">
                  View Tour Packages
                </ButtonLink>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <VisualFrame image={destination.image} className="min-h-[320px]" />
            </FadeIn>
          </div>
        </Container>
      </section>
      <CtaBanner
        title={`Ready for ${destination.name}?`}
        description="Share your travel date and group size—we will recommend the right vehicle and trip type."
      />
    </>
  );
}
