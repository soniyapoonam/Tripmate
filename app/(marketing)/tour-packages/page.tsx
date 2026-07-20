import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";
import { tourPackages } from "@/content/tours";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: pageSeo.tours.title,
  description: pageSeo.tours.description,
};

export default function TourPackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="Curated chauffeur-driven tours across North India"
        description="Thoughtful pacing, dedicated vehicles, and destination-aware drivers for heritage, hills, and spiritual circuits."
        image={IMAGE_PROMPTS.toursBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "Tour Packages" }]} />}
      />

      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {tourPackages.map((tour, index) => (
              <FadeIn key={tour.slug} delay={index * 0.05}>
                <Card hoverable padding="none" className="overflow-hidden">
                  <VisualFrame image={tour.image} className="min-h-[220px] rounded-none" />
                  <div className="p-6">
                    <div className="mb-3 flex flex-wrap gap-2">
                      <Badge>{tour.duration}</Badge>
                      <Badge variant="secondary">From {tour.priceFrom}</Badge>
                    </div>
                    <h2 className="mb-2 text-xl font-semibold text-heading">{tour.title}</h2>
                    <p className="mb-2 text-sm font-medium text-primary">{tour.destination}</p>
                    <p className="mb-4 text-sm text-paragraph">{tour.summary}</p>
                    <ul className="mb-5 space-y-1 text-sm text-paragraph">
                      {tour.inclusions.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                    <Link
                      href={`${ROUTES.tours}/${tour.slug}`}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      View package details
                    </Link>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner title="Want a custom tour itinerary instead?" />
    </>
  );
}
