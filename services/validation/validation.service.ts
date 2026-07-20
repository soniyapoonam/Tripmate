/**
 * Validation service — reusable entry point for booking rules.
 * Implementation lives in booking.validation (Zod); this facade keeps imports stable.
 */
import {
  isBookingReady,
  isTripReady,
  validateBooking,
  validateBookingFull,
  validateBookingTrip,
} from "@/services/booking/booking.validation";
import type { BookingFormValues } from "@/services/booking/booking.types";
import type {
  BookingValidationMode,
  BookingValidationResult,
} from "@/services/booking/booking.validation";

export {
  INDIAN_MOBILE_REGEX,
  bookingFullSchema,
  bookingTripSchema,
  isBookingFormComplete,
  isBookingReady,
  isTripReady,
  normalizeIndianPhone,
  todayIsoDate,
  validateBooking,
  validateBookingFull,
  validateBookingTrip,
} from "@/services/booking/booking.validation";

export type {
  BookingFieldErrors,
  BookingValidationMode,
  BookingValidationResult,
} from "@/services/booking/booking.validation";

export const validationService = {
  validate(
    values: BookingFormValues,
    mode: BookingValidationMode = "full",
  ): BookingValidationResult {
    return validateBooking(values, mode);
  },
  validateTrip(values: BookingFormValues): BookingValidationResult {
    return validateBookingTrip(values);
  },
  validateFull(values: BookingFormValues): BookingValidationResult {
    return validateBookingFull(values);
  },
  /** Field checklist — pickup, drop, date, time, passengers, phone, email, journey, vehicle */
  validateFields(values: BookingFormValues, mode: BookingValidationMode = "full") {
    return validateBooking(values, mode);
  },
  isTripReady,
  isBookingReady,
};
