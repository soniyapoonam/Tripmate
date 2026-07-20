import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { Container } from "@/components/ui/Container";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: pageSeo.services.title,
  description: pageSeo.services.description,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Taxi services designed for real North India journeys"
        description="One-way drops, round trips, airport transfers, corporate travel, local packages, and curated tours—each with clear inclusions and professional chauffeurs."
        image={IMAGE_PROMPTS.servicesBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "Services" }]} />}
      />
      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.slug} delay={index * 0.04}>
                <ServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner title="Tell us your route—we will match the right service" />
    </>
  );
}
