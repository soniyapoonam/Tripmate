import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FadeIn } from "@/components/shared/FadeIn";
import { Container } from "@/components/ui/Container";
import { termsSections } from "@/content/legal";
import { pageSeo } from "@/content/seo";

export const metadata: Metadata = {
  title: pageSeo.terms.title,
  description: pageSeo.terms.description,
};

export default function TermsPage() {
  return (
    <section className="bg-section py-12 md:py-16">
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
        <FadeIn>
          <h1 className="text-desktop-heading mt-6 mb-4 font-bold text-heading">
            Terms & Conditions
          </h1>
          <p className="mb-10 text-paragraph">
            You have to follow these rules when using this website and booking with Trip Mate Tour /
            TripMate Travels.
          </p>
        </FadeIn>
        <div className="space-y-8 rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-soft md:p-10">
          {termsSections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-3 text-xl font-semibold text-heading">{section.title}</h2>
              <p className="text-paragraph">{section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
