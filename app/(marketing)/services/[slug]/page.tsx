import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FadeIn } from "@/components/shared/FadeIn";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { getServiceBySlug, services } from "@/content/services";
import { ROUTES } from "@/constants/routes";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} | TripMate Travels`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="bg-section py-12 md:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Services", href: ROUTES.services },
              { label: service.title },
            ]}
          />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
            <FadeIn>
              <p className="mb-3 text-sm font-semibold tracking-wide text-primary uppercase">
                Service Detail
              </p>
              <h1 className="text-desktop-heading mb-4 font-bold text-heading">{service.title}</h1>
              <p className="mb-6 text-lg text-paragraph">{service.description}</p>
              <BookNowButton>Book This Service</BookNowButton>
            </FadeIn>
            <FadeIn delay={0.1}>
              <VisualFrame image={service.image} className="min-h-[320px]" />
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <h2 className="mb-6 text-2xl font-bold text-heading">What you can expect</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {service.features.map((feature) => (
              <Card key={feature}>{feature}</Card>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title={`Need ${service.title.toLowerCase()} support today?`}
        description="Share your date and pickup point—we will confirm vehicle options and a clear fare estimate."
      />
    </>
  );
}
