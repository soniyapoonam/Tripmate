"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Clock3,
  Headphones,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion } from "@/components/shared/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO } from "@/constants";
import { faqs } from "@/content/faqs";
import { ROUTES } from "@/constants/routes";
import { BookingWidget } from "@/features/booking/components/BookingWidget";
import { focusBookingForm } from "@/features/booking/focusBookingForm";
import { useBookingStore } from "@/features/booking/store/useBookingStore";

const benefits = [
  {
    icon: Clock3,
    title: "Fast confirmation",
    description: "Share your trip details and get clear next steps without waiting around.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & reliable",
    description: "Verified chauffeurs, well-maintained vehicles, and passenger-first driving.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent pricing",
    description: "Know what is included before you confirm—no surprise add-ons at pickup.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    description: "Call or WhatsApp anytime for airport runs, outstation trips, and tours.",
  },
];

/**
 * /book-now — same BookingWidget as Homepage (form + shared modal).
 */
export function BookNowPageClient() {
  const searchParams = useSearchParams();
  const applyPrefill = useBookingStore((state) => state.applyPrefill);

  useEffect(() => {
    applyPrefill({
      pickup: searchParams.get("pickup") ?? undefined,
      drop: searchParams.get("drop") ?? undefined,
      journey: searchParams.get("journey") ?? undefined,
      tripType: searchParams.get("tripType") ?? undefined,
      date: searchParams.get("date") ?? undefined,
      pickupDate: searchParams.get("pickupDate") ?? undefined,
      time: searchParams.get("time") ?? undefined,
      pickupTime: searchParams.get("pickupTime") ?? undefined,
      returnDate: searchParams.get("returnDate") ?? undefined,
      returnTime: searchParams.get("returnTime") ?? undefined,
      vehicle: searchParams.get("vehicle") ?? undefined,
      passengers: searchParams.get("passengers") ?? undefined,
      luggage: searchParams.get("luggage") ?? undefined,
      name: searchParams.get("name") ?? undefined,
      phone: searchParams.get("phone") ?? undefined,
      email: searchParams.get("email") ?? undefined,
      notes: searchParams.get("notes") ?? undefined,
    });
  }, [applyPrefill, searchParams]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      focusBookingForm();
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <section className="bg-section py-12 md:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Book Now" }]} />
          <FadeIn>
            <p className="mt-6 mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
              <Sparkles className="size-3.5" aria-hidden />
              Online Booking
            </p>
            <h1 className="text-desktop-heading mb-4 font-bold text-heading">
              Book your TripMate taxi
            </h1>
            <p className="max-w-2xl text-lg text-paragraph">
              Instant Quote • Safe Journey • Transparent Pricing. Check availability to open your
              premium trip quote, choose a vehicle, and confirm your ride.
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-white py-12 md:py-16">
        <Container className="max-w-3xl">
          <BookingWidget tone="page" autoFocusPickup />
        </Container>
      </section>

      <section className="bg-section py-16 md:py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Benefits"
              title="Why travelers book with TripMate"
              description="Premium chauffeur travel with clear fares across North India."
              align="center"
              className="mb-12"
            />
          </FadeIn>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.05}>
                <Card className="h-full">
                  <item.icon className="mb-4 size-6 text-primary" aria-hidden />
                  <h3 className="mb-2 text-lg font-semibold text-heading">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-paragraph">{item.description}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <FadeIn>
              <SectionHeading
                eyebrow="FAQ"
                title="Answers before you confirm"
                description="Quick clarity on booking, pricing, vehicles, and airport pickups."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={ROUTES.faq}>View All FAQs</ButtonLink>
                <ButtonLink href={CONTACT_INFO.whatsappHref} variant="outline">
                  WhatsApp Us
                </ButtonLink>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <Accordion items={faqs.slice(0, 5)} />
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
