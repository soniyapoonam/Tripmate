import type { Metadata } from "next";

import { CtaBanner } from "@/components/shared/CtaBanner";
import { AboutTeaser } from "@/features/home/components/AboutTeaser";
import { BlogPreview } from "@/features/home/components/BlogPreview";
import { ContactPreview } from "@/features/home/components/ContactPreview";
import { DestinationsPreview } from "@/features/home/components/DestinationsPreview";
import { FaqPreview } from "@/features/home/components/FaqPreview";
import { FleetPreview } from "@/features/home/components/FleetPreview";
import { HeroSection } from "@/features/home/components/HeroSection";
import { RoutesPreview } from "@/features/home/components/RoutesPreview";
import { ServicesSection } from "@/features/home/components/ServicesSection";
import { StatsSection } from "@/features/home/components/StatsSection";
import { TestimonialsSection } from "@/features/home/components/TestimonialsSection";
import { WhyChooseSection } from "@/features/home/components/WhyChooseSection";
import { pageSeo } from "@/content/seo";

export const metadata: Metadata = {
  title: { absolute: pageSeo.home.title },
  description: pageSeo.home.description,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutTeaser />
      <ServicesSection />
      <WhyChooseSection />
      <FleetPreview />
      <RoutesPreview />
      <DestinationsPreview />
      <TestimonialsSection />
      <BlogPreview />
      <FaqPreview />
      <ContactPreview />
      <CtaBanner />
    </>
  );
}
