import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { FleetCard } from "@/components/shared/FleetCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { fleet } from "@/content/fleet";
import { ROUTES } from "@/constants/routes";

export function FleetPreview() {
  return (
    <section className="bg-white section-y">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Our Fleet"
            title="Choose the right cabin for every trip"
            description="Sedans for swift city hops, Innova Crysta for long highways, and Tempo Travellers when the whole group is coming along."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {fleet.slice(0, 3).map((vehicle, index) => (
            <FadeIn key={vehicle.slug} delay={index * 0.05}>
              <FleetCard vehicle={vehicle} />
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.fleet}>View Full Fleet</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
