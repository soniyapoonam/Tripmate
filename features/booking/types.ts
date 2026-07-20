/**
 * Re-exports booking domain types for feature consumers.
 * Source of truth: @/services/booking
 */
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
} from "@/services/booking";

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
  isBookingFormComplete,
  isBookingReady,
  isTripReady,
} from "@/services/booking";
