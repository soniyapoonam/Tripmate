import {
  BOOKING_FORM_ID,
  BOOKING_PICKUP_FIELD_ID,
} from "@/features/booking/types";

/** Smooth-scroll to the shared booking form and focus pickup. */
export function focusBookingForm() {
  if (typeof window === "undefined") return;

  const form = document.getElementById(BOOKING_FORM_ID);
  form?.scrollIntoView({ behavior: "smooth", block: "center" });

  window.setTimeout(() => {
    const pickup = document.getElementById(BOOKING_PICKUP_FIELD_ID);
    pickup?.focus();
  }, 450);
}
