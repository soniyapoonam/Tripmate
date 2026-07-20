import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { whyChoose } from "@/content/stats";
import { getIcon } from "@/lib/icons";

export function WhyChooseSection() {
  return (
    <section className="section-glow bg-section section-y-lg">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Why Choose TripMate"
            title="Built for trust before the first kilometer"
            description="Premium travel is not only about the car—it is about clarity, consistency, and care at every step."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {whyChoose.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <FadeIn key={item.id} delay={index * 0.05}>
                <Card hoverable className="h-full">
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-[14px] bg-primary/10 text-primary">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-heading">{item.title}</h3>
                  <p className="text-paragraph">{item.description}</p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
