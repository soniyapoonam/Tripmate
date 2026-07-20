import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { company } from "@/content/company";
import { ROUTES } from "@/constants/routes";

export function AboutTeaser() {
  return (
    <section className="section-glow bg-section section-y-lg">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn>
            <VisualFrame image={company.aboutImage} className="min-h-[340px] md:min-h-[420px]" />
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading
              eyebrow="About TripMate"
              title="A premium taxi partner you can trust on every mile"
              description={company.story}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[var(--radius-card)] border border-border bg-section p-5">
                <h3 className="mb-2 font-semibold text-heading">Our Mission</h3>
                <p className="text-sm text-paragraph">{company.mission}</p>
              </div>
              <div className="rounded-[var(--radius-card)] border border-border bg-section p-5">
                <h3 className="mb-2 font-semibold text-heading">Our Vision</h3>
                <p className="text-sm text-paragraph">{company.vision}</p>
              </div>
            </div>
            <div className="mt-8">
              <ButtonLink href={ROUTES.about}>Know More About Us</ButtonLink>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
