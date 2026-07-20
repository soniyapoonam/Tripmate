/**
 * Booking domain configuration — IDs, limits, lifecycle defaults.
 */
export const bookingConfig = {
  formId: "smart-booking-form",
  pickupFieldId: "booking-pickup",
  referencePrefix: "TM",
  referencePad: 5,
  limits: {
    minPassengers: 1,
    maxPassengers: 20,
    minLuggage: 0,
    maxLuggage: 20,
    minLocationLength: 2,
  },
  submitDelayMs: 650,
  quote: {
    distanceDelayMs: 420,
    availabilityDelayMs: 320,
    locationDelayMs: 180,
  },
  defaultJourneyType: "one-way" as const,
  persistKey: "tripmate-booking-draft",
} as const;

export type BookingConfig = typeof bookingConfig;
