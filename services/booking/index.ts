export type {
  BookingAvailabilityResult,
  BookingCustomer,
  BookingFareEstimate,
  BookingFormValues,
  BookingQueryPrefill,
  BookingRecord,
  BookingStatus,
  CreateBookingPayload,
  JourneyType,
  MockBookingSubmitResult,
  TripType,
  VehicleType,
  VehicleTypeOption,
} from "./booking.types";

export {
  BOOKING_FORM_ID,
  BOOKING_PICKUP_FIELD_ID,
  DEFAULT_BOOKING_VALUES,
  DEFAULT_CUSTOMER,
  JOURNEY_TYPE_OPTIONS,
  TRIP_TYPE_OPTIONS,
  VEHICLE_TYPE_OPTIONS,
  getJourneyLabel,
  getVehicleLabel,
} from "./booking.types";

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
} from "./booking.validation";
export type {
  BookingFieldErrors,
  BookingValidationMode,
  BookingValidationResult,
} from "./booking.validation";

export { bookingApi } from "./booking.api";
export {
  bookingService,
  generateBookingId,
  generateBookingReference,
  mockBookingProvider,
  prefillFromQuery,
  submitMockBooking,
  toCreateBookingPayload,
} from "./booking.service";
export {
  createLaravelBookingProvider,
} from "./booking.providers";
export type { BookingProvider, BookingProviderId } from "./booking.providers";
