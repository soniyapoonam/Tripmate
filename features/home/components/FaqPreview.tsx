import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/shared/Accordion";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { faqs } from "@/content/faqs";
import { ROUTES } from "@/constants/routes";

export function FaqPreview() {
  return (
    <section className="bg-section section-y">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeIn>
            <SectionHeading
              eyebrow="FAQs"
              title="Answers before you hit the road"
              description="Quick clarity on booking, pricing, vehicles, and airport pickups."
            />
            <div className="mt-8">
              <ButtonLink href={ROUTES.faq}>View All FAQs</ButtonLink>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Accordion items={faqs.slice(0, 5)} />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
