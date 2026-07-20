"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StarRating } from "@/components/shared/StarRating";
import { testimonials } from "@/content/testimonials";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const item = testimonials[index];

  return (
    <section className="bg-section section-y">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Testimonials"
            title="Stories from travelers who chose TripMate"
            description="Real journeys. Clear communication. Comfortable miles."
            align="center"
            className="mb-12"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="mx-auto max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="text-center">
                  <StarRating rating={item.rating} className="mb-4 justify-center" />
                  <p className="mb-6 text-lg text-heading md:text-xl">&ldquo;{item.review}&rdquo;</p>
                  <p className="font-semibold text-heading">{item.name}</p>
                  <p className="text-sm text-paragraph">
                    {item.location} · {item.trip}
                  </p>
                </Card>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((testimonial, testimonialIndex) => (
                <button
                  key={testimonial.id}
                  type="button"
                  aria-label={`Show review ${testimonialIndex + 1}`}
                  className={`h-2.5 rounded-full transition-ui ${
                    testimonialIndex === index ? "w-8 bg-primary" : "w-2.5 bg-border"
                  }`}
                  onClick={() => setIndex(testimonialIndex)}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
