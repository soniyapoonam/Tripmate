import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { getTourBySlug, tourPackages } from "@/content/tours";
import { ROUTES } from "@/constants/routes";

export function generateStaticParams() {
  return tourPackages.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};
  return {
    title: `${tour.title} | TripMate Travels`,
    description: tour.summary,
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  return (
    <>
      <section className="bg-section py-12 md:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Tour Packages", href: ROUTES.tours },
              { label: tour.title },
            ]}
          />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
            <FadeIn>
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge>{tour.duration}</Badge>
                <Badge variant="secondary">From {tour.priceFrom}</Badge>
              </div>
              <h1 className="text-desktop-heading mb-4 font-bold text-heading">{tour.title}</h1>
              <p className="mb-2 font-medium text-primary">{tour.destination}</p>
              <p className="mb-6 text-lg text-paragraph">{tour.summary}</p>
              <BookNowButton>Enquire for this package</BookNowButton>
            </FadeIn>
            <FadeIn delay={0.1}>
              <VisualFrame image={tour.image} className="min-h-[320px]" />
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <h2 className="mb-6 text-2xl font-bold text-heading">Package inclusions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {tour.inclusions.map((item) => (
              <Card key={item}>{item}</Card>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner title="Customize dates, hotels, or vehicle class with our team" />
    </>
  );
}
