"use client";

import { MessageCircle } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { CONTACT_INFO } from "@/constants";

export interface CtaBannerProps {
  title?: string;
  description?: string;
  /** When set, uses a normal link instead of the shared Book Now behaviour. */
  primaryHref?: string;
  primaryLabel?: string;
}

export function CtaBanner({
  title = "Ready for a smoother ride across North India?",
  description = "Tell us where you are going. We will match the right vehicle, chauffeur, and fare clarity—day or night.",
  primaryHref,
  primaryLabel = "Book Your Ride",
}: CtaBannerProps) {
  return (
    <section className="relative py-16 md:py-24">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-[32px] bg-black px-6 py-12 text-center shadow-large md:px-14 md:py-16">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 30%, rgba(238,86,11,.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,122,47,.18), transparent 35%)",
              }}
              aria-hidden
            />
            <div className="relative">
              <p className="mb-3 text-sm font-semibold tracking-wide text-primary uppercase">
                Start your journey
              </p>
              <h2 className="text-section-heading mb-4 font-bold text-white">{title}</h2>
              <p className="mx-auto mb-8 max-w-2xl text-base text-white/70 md:text-lg">
                {description}
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                {primaryHref ? (
                  <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
                ) : (
                  <BookNowButton>{primaryLabel}</BookNowButton>
                )}
                <ButtonLink
                  href={CONTACT_INFO.whatsappHref}
                  variant="secondary"
                  className="border-white text-white hover:bg-white hover:text-heading"
                  leftIcon={<MessageCircle className="size-4" />}
                >
                  WhatsApp Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
