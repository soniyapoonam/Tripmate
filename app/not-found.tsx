import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BookNowLink } from "@/features/booking/BookNowLink";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Page Not Found | TripMate Travels",
  description: "The page you requested could not be found. Return home or contact TripMate support.",
};

export default function NotFoundPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-section py-24 md:py-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{ backgroundImage: "var(--gradient-primary)" }}
          aria-hidden
        />
        <Container className="relative mx-auto max-w-xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-primary uppercase">404 Error</p>
          <h1 className="text-desktop-heading mb-4 font-bold text-heading">
            This route is off the map
          </h1>
          <p className="mb-8 text-lg text-paragraph">
            The page you are looking for does not exist or may have moved. Let us get you back to a
            reliable TripMate destination.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.home}>Back to Home</ButtonLink>
            <ButtonLink href={ROUTES.contact} variant="outline">
              Contact Support
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-paragraph">
            Or{" "}
            <BookNowLink className="font-semibold text-primary hover:underline">
              start a booking enquiry
            </BookNowLink>{" "}
            with our team.
          </p>
        </Container>
      </section>
    </SiteShell>
  );
}
