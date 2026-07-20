import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { fleet } from "@/content/fleet";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";

export const metadata: Metadata = {
  title: pageSeo.fleet.title,
  description: pageSeo.fleet.description,
};

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Fleet"
        title="A vehicle class for every passenger count and road type"
        description="From economy sedans to Innova Crysta and Tempo Travellers—each vehicle is selected for comfort, cleanliness, and highway readiness."
        image={IMAGE_PROMPTS.fleetBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "Fleet" }]} />}
      />

      <section className="bg-white py-16 md:py-20">
        <Container className="space-y-10">
          {fleet.map((vehicle, index) => (
            <FadeIn key={vehicle.slug} delay={index * 0.04}>
              <Card
                id={vehicle.slug}
                padding="none"
                className="overflow-hidden scroll-mt-28"
              >
                <div className="grid lg:grid-cols-2">
                  <VisualFrame
                    image={vehicle.image}
                    className="min-h-[260px] rounded-none lg:min-h-full"
                  />
                  <div className="p-6 md:p-8">
                    <Badge className="mb-3">{vehicle.category}</Badge>
                    <h2 className="mb-3 text-2xl font-bold text-heading">{vehicle.name}</h2>
                    <p className="mb-4 text-paragraph">{vehicle.bestFor}</p>
                    <ul className="mb-5 space-y-2 text-sm text-paragraph">
                      <li>
                        <strong className="text-heading">Passengers:</strong> {vehicle.passengers}
                      </li>
                      <li>
                        <strong className="text-heading">Luggage:</strong> {vehicle.luggage}
                      </li>
                    </ul>
                    <div className="mb-6 flex flex-wrap gap-2">
                      {vehicle.features.map((feature) => (
                        <Badge key={feature} variant="neutral">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <BookNowButton size="sm">Book {vehicle.name}</BookNowButton>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </Container>
      </section>

      <CtaBanner title="Not sure which vehicle fits your trip?" />
    </>
  );
}
