import { Mail, MapPin, Phone } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CONTACT_INFO } from "@/constants";
import { ROUTES } from "@/constants/routes";

export function ContactPreview() {
  return (
    <section className="bg-white section-y">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Talk to a TripMate travel specialist"
            description="Prefer WhatsApp, a quick call, or a detailed enquiry? We are available around the clock."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-3">
          {[
            {
              icon: Phone,
              label: "Call",
              value: CONTACT_INFO.phone,
              href: CONTACT_INFO.phoneHref,
            },
            {
              icon: Mail,
              label: "Email",
              value: CONTACT_INFO.email,
              href: CONTACT_INFO.emailHref,
            },
            {
              icon: MapPin,
              label: "Office Address",
              value: CONTACT_INFO.address,
              href: CONTACT_INFO.mapsHref,
            },
          ].map((item, index) => (
            <FadeIn key={item.label} delay={index * 0.05}>
              <Card className="h-full text-center">
                <item.icon className="mx-auto mb-3 size-6 text-primary" aria-hidden />
                <p className="mb-1 text-sm font-semibold text-heading">{item.label}</p>
                <a
                  href={item.href}
                  className="text-sm text-paragraph hover:text-primary"
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.value}
                </a>
              </Card>
            </FadeIn>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.contact}>Contact Now</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
