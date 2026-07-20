"use client";

import { BookingFlowModal } from "@/features/booking/components/BookingFlowModal";
import { BookingForm } from "@/features/booking/components/BookingForm";
import type { BookingFieldTone } from "@/features/booking/components/fieldStyles";
import { cn } from "@/utils/cn";

export interface BookingWidgetProps {
  tone?: BookingFieldTone;
  autoFocusPickup?: boolean;
  className?: string;
  /** @deprecated Customer details live in the booking modal. */
  showCustomerFields?: boolean;
  /** @deprecated Book Now lives in the booking modal. */
  showFormBookNow?: boolean;
}

/**
 * ONE reusable booking component — Homepage Hero + /book-now.
 * Hero stays clean: form only. Check Availability opens BookingFlowModal.
 */
export function BookingWidget({
  tone = "hero",
  autoFocusPickup = false,
  className,
}: BookingWidgetProps) {
  const isHero = tone === "hero";

  return (
    <div
      className={cn(className)}
      data-booking-widget
      data-booking-extensions="places,routes,distance,fare,availability,laravel,payment,whatsapp,email"
    >
      <div
        className={cn(
          "rounded-[var(--radius-hero-card)] border p-5 shadow-large sm:p-7",
          isHero ? "glass-surface border-white/20" : "border-border bg-white",
        )}
      >
        <BookingForm variant={tone} autoFocusPickup={autoFocusPickup} />
      </div>
      <BookingFlowModal />
    </div>
  );
}
