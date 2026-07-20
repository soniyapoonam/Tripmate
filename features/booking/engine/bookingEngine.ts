import { availabilityService } from "@/services/availability";
import { bookingService } from "@/services/booking";
import { distanceService } from "@/services/distance";
import { fareService } from "@/services/fare";
import { locationService } from "@/services/location";
import { notificationService } from "@/services/notification";
import { validationService } from "@/services/validation";
import { vehicleService } from "@/services/vehicle";
import type { BookingFormValues } from "@/services/booking";
import type { BookingValidationMode } from "@/services/booking";
import type { VehicleFilterId, VehicleQuoteCard } from "@/services/vehicle";
import type { FareInput } from "@/services/fare";
import {
  applyVehicleSelection,
  runSmartQuote,
} from "@/features/booking/quote/runSmartQuote";
import type { BookingQuoteState } from "@/features/booking/quote/quote.types";
import { resolveBookingLifecycle } from "@/utils/booking-lifecycle";
import { createBookingLoadingHandlers } from "@/utils/booking-loading";
import { appErrorFromMessage } from "@/types/errors";

/**
 * Single reusable Booking Engine.
 * Hero, /book-now, modal, and future mobile must orchestrate through this —
 * never call providers or duplicate quote/submit logic in UI.
 */
export const bookingEngine = {
  /** Trip / full validation */
  validate(values: BookingFormValues, mode: BookingValidationMode = "trip") {
    return validationService.validate(values, mode);
  },

  validateTrip(values: BookingFormValues) {
    return validationService.validateTrip(values);
  },

  validateFull(values: BookingFormValues) {
    return validationService.validateFull(values);
  },

  /** Distance → availability → fare → vehicles */
  async quote(input: {
    form: BookingFormValues;
    filter: VehicleFilterId;
    onProgress?: (message: string) => void;
  }): Promise<BookingQuoteState> {
    return runSmartQuote(input);
  },

  async checkAvailability(form: BookingFormValues) {
    return availabilityService.check({
      pickupDate: form.pickupDate,
      pickupTime: form.pickupTime,
      passengerCount: form.passengerCount,
    });
  },

  async estimateRoute(pickup: string, drop: string, departureAt?: string) {
    return distanceService.estimateRoute({ pickup, drop, departureAt });
  },

  calculateFare(input: FareInput) {
    return fareService.calculate(input);
  },

  applyVehicleSelection(form: BookingFormValues, card: VehicleQuoteCard) {
    return applyVehicleSelection(form, card);
  },

  async submit(values: BookingFormValues) {
    return bookingService.submitMockBooking(values);
  },

  async notifyBooking(input: {
    bookingId: string;
    bookingReference: string;
    phone: string;
    email: string;
  }) {
    return notificationService.sendBookingNotifications(input);
  },

  resolveLifecycle: resolveBookingLifecycle,
  createLoadingHandlers: createBookingLoadingHandlers,
  toAppError: appErrorFromMessage,

  /** Provider-agnostic service accessors (for advanced callers / tests) */
  services: {
    booking: bookingService,
    fare: fareService,
    vehicle: vehicleService,
    location: locationService,
    distance: distanceService,
    availability: availabilityService,
    notification: notificationService,
    validation: validationService,
  },
} as const;

export type BookingEngine = typeof bookingEngine;
