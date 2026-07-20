import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/content/services";
import { ROUTES } from "@/constants/routes";

export function ServicesSection() {
  return (
    <section className="section-glow bg-white section-y-lg">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Our Services"
            title="Every journey type, handled with premium care"
            description="From one-way drops to multi-day tours, TripMate covers the travel moments that matter most across North India."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.slice(0, 8).map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.05}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.services} variant="outline">
            View All Services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
