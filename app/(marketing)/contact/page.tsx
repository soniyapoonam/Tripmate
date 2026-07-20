import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactForm } from "@/components/shared/ContactForm";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageHero } from "@/components/shared/PageHero";
import { Accordion } from "@/components/shared/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { businessHours } from "@/content/company";
import { faqs } from "@/content/faqs";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { pageSeo } from "@/content/seo";
import { CONTACT_INFO } from "@/constants";

export const metadata: Metadata = {
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s plan your next comfortable journey"
        description="Call, WhatsApp, or send an enquiry. Our team helps with routes, vehicle recommendations, and booking confirmation support."
        image={IMAGE_PROMPTS.contactBanner}
        breadcrumbs={<Breadcrumbs items={[{ label: "Contact" }]} />}
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={CONTACT_INFO.phoneHref}>Call Now</ButtonLink>
            <ButtonLink href={CONTACT_INFO.whatsappHref} variant="outline">
              WhatsApp
            </ButtonLink>
          </div>
        }
      />

      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <FadeIn>
              <div className="space-y-4">
                <Card>
                  <div className="flex gap-3">
                    <Phone className="mt-1 size-5 text-primary" aria-hidden />
                    <div>
                      <p className="font-semibold text-heading">Phone / WhatsApp</p>
                      <a href={CONTACT_INFO.phoneHref} className="text-paragraph hover:text-primary">
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex gap-3">
                    <Mail className="mt-1 size-5 text-primary" aria-hidden />
                    <div>
                      <p className="font-semibold text-heading">Email</p>
                      <a href={CONTACT_INFO.emailHref} className="text-paragraph hover:text-primary">
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex gap-3">
                    <MapPin className="mt-1 size-5 text-primary" aria-hidden />
                    <div>
                      <p className="font-semibold text-heading">Office Address</p>
                      <a
                        href={CONTACT_INFO.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-paragraph hover:text-primary"
                      >
                        {CONTACT_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </a>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div className="flex gap-3">
                    <Clock3 className="mt-1 size-5 text-primary" aria-hidden />
                    <div>
                      <p className="mb-2 font-semibold text-heading">Business Hours</p>
                      <ul className="space-y-1 text-sm text-paragraph">
                        {businessHours.map((item) => (
                          <li key={item.day}>
                            <span className="font-medium text-heading">{item.day}:</span> {item.hours}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <Card>
                <h2 className="mb-4 text-2xl font-bold text-heading">Send an enquiry</h2>
                <ContactForm />
              </Card>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="bg-section py-16">
        <Container>
          <h2 className="mb-4 text-2xl font-bold text-heading">Find us on the map</h2>
          <p className="mb-6 max-w-2xl text-paragraph">
            Visit TripMate Travels at our Mohali office, or open the location in Google Maps for
            directions.
          </p>
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-white shadow-soft">
            <iframe
              title="TripMate Travels on Google Maps"
              src={CONTACT_INFO.mapsEmbedHref}
              className="h-[320px] w-full border-0 md:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="mt-4">
            <ButtonLink
              href={CONTACT_INFO.mapsHref}
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-heading">Quick answers</h2>
          <Accordion items={faqs.slice(0, 4)} />
        </Container>
      </section>
    </>
  );
}
