import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { DestinationCard } from "@/components/shared/DestinationCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { destinations } from "@/content/destinations";
import { ROUTES } from "@/constants/routes";

export function DestinationsPreview() {
  return (
    <section className="bg-white section-y">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Popular Destinations"
            title="Iconic North India routes, chauffeur-ready"
            description="Hill stations, heritage cities, and spiritual circuits—planned with comfortable vehicles and experienced drivers."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {destinations.slice(0, 3).map((destination, index) => (
            <FadeIn key={destination.slug} delay={index * 0.05}>
              <DestinationCard destination={destination} />
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.destinations} variant="outline">
            Explore All Destinations
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
