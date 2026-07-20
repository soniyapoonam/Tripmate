import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FadeIn } from "@/components/shared/FadeIn";
import { Container } from "@/components/ui/Container";
import { privacySections } from "@/content/legal";
import { pageSeo } from "@/content/seo";

export const metadata: Metadata = {
  title: pageSeo.privacy.title,
  description: pageSeo.privacy.description,
};

export default function PrivacyPage() {
  return (
    <section className="bg-section py-12 md:py-16">
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <FadeIn>
          <h1 className="text-desktop-heading mt-6 mb-4 font-bold text-heading">Privacy Policy</h1>
          <p className="mb-10 text-paragraph">
            We at Trip Mate Tour take your personal information seriously. This policy explains how
            that information is handled.
          </p>
        </FadeIn>
        <div className="space-y-8 rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-soft md:p-10">
          {privacySections.map((section) => (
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
