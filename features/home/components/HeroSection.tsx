"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconButton } from "@/components/ui/IconButton";
import { BookNowButton } from "@/features/booking/BookNowButton";
import { BookingWidget } from "@/features/booking/components/BookingWidget";
import { IMAGE_PROMPTS } from "@/content/image-prompts";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/utils/cn";

const slides = [
  {
    id: 1,
    eyebrow: "Premium North India Travel",
    title: "Top-Notch Taxi Service Across North India",
    description:
      "Chauffeur-driven comfort for airport runs, outstation escapes, and family tours—with transparent fares and 24/7 support.",
    cta: "Book Your Ride",
    isBookingCta: true as const,
    href: ROUTES.bookNow,
    image: IMAGE_PROMPTS.heroHome,
  },
  {
    id: 2,
    eyebrow: "Airport & City Transfers",
    title: "On-Time Pickups. Calm Arrivals. Zero Guesswork.",
    description:
      "Flight-aware airport transfers and reliable city packages designed for busy professionals and careful families.",
    cta: "Explore Airport Transfer",
    isBookingCta: false as const,
    href: `${ROUTES.services}/airport-transfer`,
    image: IMAGE_PROMPTS.servicesBanner,
  },
  {
    id: 3,
    eyebrow: "Hills, Heritage & Highways",
    title: "From Delhi to the Hills—Travel the Premium Way",
    description:
      "Shimla, Manali, Jaipur, Agra and beyond. Clean vehicles, experienced drivers, and itineraries that feel effortless.",
    cta: "View Destinations",
    isBookingCta: false as const,
    href: ROUTES.destinations,
    image: IMAGE_PROMPTS.destinationsBanner,
  },
];

const trust = ["24/7 Support", "Verified Drivers", "Secure Payments", "Instant Booking Help"];

/** Shared dark base — always painted so crossfades never show white. */
const SLIDE_BACKGROUNDS = [
  {
    id: 1,
    gradient:
      "radial-gradient(circle at 12% 18%, rgba(238,86,11,.55), transparent 34%), radial-gradient(circle at 78% 30%, rgba(255,122,47,.28), transparent 30%), radial-gradient(circle at 70% 80%, rgba(66,83,101,.55), transparent 40%)",
  },
  {
    id: 2,
    gradient:
      "radial-gradient(circle at 80% 20%, rgba(238,86,11,.48), transparent 36%), radial-gradient(circle at 20% 60%, rgba(255,122,47,.22), transparent 32%), radial-gradient(circle at 50% 90%, rgba(66,83,101,.5), transparent 42%)",
  },
  {
    id: 3,
    gradient:
      "radial-gradient(circle at 30% 25%, rgba(238,86,11,.5), transparent 34%), radial-gradient(circle at 85% 55%, rgba(255,122,47,.26), transparent 34%), radial-gradient(circle at 40% 85%, rgba(66,83,101,.52), transparent 40%)",
  },
] as const;

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(() => SLIDE_BACKGROUNDS.map((_, i) => i === 0));

  useEffect(() => {
    // Mark gradient slides ready immediately; structure ready for image preload later.
    setReady(SLIDE_BACKGROUNDS.map(() => true));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[index];

  const goTo = (next: number) => {
    const target = (next + slides.length) % slides.length;
    if (!ready[target]) return;
    setIndex(target);
  };

  return (
    <section className="relative min-h-[78vh] overflow-hidden bg-[#0b1220] md:min-h-[88vh] lg:min-h-screen">
      {/* Permanent dark base — eliminates white/blank flash between slides */}
      <div className="absolute inset-0 bg-[#0b1220]" aria-hidden />

      {/* Crossfade stack: previous stays visible until next is opaque */}
      {SLIDE_BACKGROUNDS.map((bg, slideIndex) => (
        <div
          key={bg.id}
          className="absolute inset-0 will-change-[opacity]"
          style={{
            opacity: slideIndex === index && ready[slideIndex] ? 1 : 0,
            transition: "opacity 900ms cubic-bezier(0.4, 0, 0.2, 1)",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
            pointerEvents: "none",
            zIndex: slideIndex === index ? 2 : 1,
          }}
          aria-hidden
        >
          <div className="absolute inset-0" style={{ backgroundImage: bg.gradient }} />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(120deg, transparent 40%, rgba(255,255,255,.06) 50%, transparent 60%)",
            }}
          />
          <svg
            className="absolute right-0 bottom-0 left-0 h-[38%] w-full opacity-50"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="rgba(0,0,0,.35)"
              d="M0,224L80,208C160,192,320,160,480,165.3C640,171,800,213,960,224C1120,235,1280,213,1360,202.7L1440,192L1440,320L0,320Z"
            />
          </svg>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.55) 100%)",
            }}
          />
        </div>
      ))}

      <motion.div
        className="pointer-events-none absolute top-28 right-[12%] z-[3] hidden h-28 w-28 rounded-full border border-white/10 md:block"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute bottom-32 left-[8%] z-[3] hidden h-16 w-16 rounded-full bg-primary/20 blur-xl md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <Container className="relative z-10 flex min-h-[78vh] items-center py-28 md:min-h-[88vh] lg:min-h-screen">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          <motion.div
            key={`copy-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-xl"
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary-soft uppercase backdrop-blur-md">
              <Sparkles className="size-3.5" aria-hidden />
              {slide.eyebrow}
            </p>
            <h1 className="text-hero mb-5 font-bold text-white drop-shadow-sm">{slide.title}</h1>
            <p className="mb-8 text-lg leading-relaxed text-white/82 md:text-xl">
              {slide.description}
            </p>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {slide.isBookingCta ? (
                <BookNowButton openFlowOnHome>{slide.cta}</BookNowButton>
              ) : (
                <ButtonLink href={slide.href}>{slide.cta}</ButtonLink>
              )}
              <ButtonLink
                href={ROUTES.services}
                variant="secondary"
                className="border-white text-white hover:bg-white hover:text-heading"
              >
                Explore Services
              </ButtonLink>
            </div>
            <ul className="flex flex-wrap gap-3">
              {trust.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md md:text-sm"
                >
                  ✔ {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <BookingWidget tone="hero" />
        </div>
      </Container>

      <div className="absolute right-6 bottom-8 z-10 flex gap-2 md:right-10">
        <IconButton
          label="Previous slide"
          icon={<ChevronLeft className="size-5" />}
          onClick={() => goTo(index - 1)}
          className="border-white/30 bg-white/10 text-white hover:bg-white/20"
        />
        <IconButton
          label="Next slide"
          icon={<ChevronRight className="size-5" />}
          onClick={() => goTo(index + 1)}
          className="border-white/30 bg-white/10 text-white hover:bg-white/20"
        />
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((item, slideIndex) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Go to slide ${slideIndex + 1}`}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300",
              slideIndex === index ? "w-8 bg-primary shadow-glow" : "w-2.5 bg-white/50",
            )}
            onClick={() => goTo(slideIndex)}
          />
        ))}
      </div>
    </section>
  );
}
