import { bookingService, bookingApi, validateBooking } from "@/services/booking";
import type {
  BookingAvailabilityResult,
  BookingFareEstimate,
  BookingFormValues,
  BookingQueryPrefill,
  BookingRecord,
  BookingValidationMode,
  CreateBookingPayload,
  MockBookingSubmitResult,
  VehicleType,
} from "@/services/booking";
import { toBookingAggregate } from "@/types/booking-domain";
import type { Booking } from "@/types/booking-domain";

/**
 * Booking repository — UI / store should prefer this over raw HTTP.
 * Talks to services only (mock today → Laravel later).
 */
export const bookingRepository = {
  validate(values: BookingFormValues, mode: BookingValidationMode = "trip") {
    return validateBooking(values, mode);
  },

  prefillFromQuery(params: BookingQueryPrefill) {
    return bookingService.prefillFromQuery(params);
  },

  toPayload(values: BookingFormValues): CreateBookingPayload {
    return bookingService.toCreateBookingPayload(values);
  },

  async submitMock(values: BookingFormValues): Promise<MockBookingSubmitResult> {
    return bookingService.submitMockBooking(values);
  },

  async submitAndAggregate(values: BookingFormValues): Promise<{
    result: MockBookingSubmitResult;
    booking: Booking;
  }> {
    const result = await bookingService.submitMockBooking(values);
    return { result, booking: toBookingAggregate(result.booking) };
  },

  generateReference(date?: Date) {
    return bookingService.generateBookingReference(date);
  },

  /** Future Laravel — placeholders via bookingApi */
  async createRemote(payload: CreateBookingPayload): Promise<BookingRecord> {
    return bookingApi.createBooking(payload);
  },

  async getById(id: string): Promise<BookingRecord> {
    return bookingApi.getBooking(id);
  },

  async getByReference(reference: string): Promise<BookingRecord> {
    return bookingApi.getBookingByReference(reference);
  },

  async checkAvailability(input: {
    pickupLocation: string;
    dropLocation: string;
    pickupDate: string;
    pickupTime: string;
    vehicleType: VehicleType;
  }): Promise<BookingAvailabilityResult> {
    return bookingApi.checkAvailability(input);
  },

  async estimateFare(input: {
    pickupLocation: string;
    dropLocation: string;
    journeyType: string;
    vehicleType: VehicleType;
    couponCode?: string;
  }): Promise<BookingFareEstimate> {
    return bookingApi.estimateFare(input);
  },
};
