import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StatCounter } from "@/components/shared/StatCounter";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { company } from "@/content/company";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";
import { stats } from "@/content/stats";
import { TestimonialsSection } from "@/features/home/components/TestimonialsSection";
import { WhyChooseSection } from "@/features/home/components/WhyChooseSection";
import { FleetPreview } from "@/features/home/components/FleetPreview";

export const metadata: Metadata = {
  title: pageSeo.about.title,
  description: pageSeo.about.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Crafted for travelers who value comfort and clarity"
        description={company.story}
        image={IMAGE_PROMPTS.about}
        breadcrumbs={<Breadcrumbs items={[{ label: "About Us" }]} />}
      />

      <section className="bg-white py-16 md:py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Who we are"
              title="Premium taxi culture for North India roads"
              description="TripMate Travels blends hospitality with highway expertise—so families, corporate guests, and solo travelers can move with confidence."
              className="mb-10"
            />
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {company.values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.05}>
                <Card className="h-full">
                  <h3 className="mb-2 text-xl font-semibold text-heading">{value.title}</h3>
                  <p className="text-paragraph">{value.description}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-section py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter
                key={stat.id}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </Container>
      </section>

      <WhyChooseSection />
      <FleetPreview />
      <TestimonialsSection />
      <CtaBanner
        title="Need a Taxi?"
        description="Book your ride today with verified chauffeurs, clean vehicles, and clear communication."
      />
    </>
  );
}
