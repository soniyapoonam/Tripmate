import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";
import { FaqExplorer } from "@/features/faq/FaqExplorer";

export const metadata: Metadata = {
  title: pageSeo.faq.title,
  description: pageSeo.faq.description,
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Frequently asked questions about TripMate travel"
        description="Clear answers on bookings, fare inclusions, vehicle selection, airport pickups, payments, and cancellations."
        image={IMAGE_PROMPTS.faqBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "FAQs" }]} />}
      />
      <section className="bg-white py-16 md:py-20">
        <Container className="max-w-4xl">
          <FaqExplorer />
        </Container>
      </section>
      <CtaBanner title="Still have a question? Talk to our support team" />
    </>
  );
}
