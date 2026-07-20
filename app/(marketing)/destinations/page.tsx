import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { DestinationCard } from "@/components/shared/DestinationCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { destinations } from "@/content/destinations";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";

export const metadata: Metadata = {
  title: pageSeo.destinations.title,
  description: pageSeo.destinations.description,
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Popular North India destinations, chauffeur-ready"
        description="Hill escapes, heritage circuits, and spiritual cities—supported by outstation taxis and tour-friendly pacing."
        image={IMAGE_PROMPTS.destinationsBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "Destinations" }]} />}
      />
      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {destinations.map((destination, index) => (
              <FadeIn key={destination.slug} delay={index * 0.04}>
                <DestinationCard destination={destination} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner title="Planning a destination trip? Let’s build your route." />
    </>
  );
}
