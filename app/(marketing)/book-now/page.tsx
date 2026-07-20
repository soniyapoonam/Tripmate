import type { Metadata } from "next";
import { Suspense } from "react";

import { BookNowPageClient } from "@/features/booking/BookNowPageClient";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Book Now | TripMate Travels",
  description:
    "Book your TripMate taxi online. Fast, safe travel across North India with transparent pricing.",
};

function BookNowFallback() {
  return (
    <section className="bg-[#0b1220] py-20">
      <Container>
        <p className="text-white/70">Loading booking form…</p>
      </Container>
    </section>
  );
}

export default function BookNowPage() {
  return (
    <Suspense fallback={<BookNowFallback />}>
      <BookNowPageClient />
    </Suspense>
  );
}
