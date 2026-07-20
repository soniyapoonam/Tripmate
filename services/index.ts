/**
 * API / domain service modules.
 * UI must call these services — never apiClient or providers directly.
 */

export {
  bookingApi,
  bookingService,
  BOOKING_FORM_ID,
  BOOKING_PICKUP_FIELD_ID,
  DEFAULT_BOOKING_VALUES,
  VEHICLE_TYPE_OPTIONS,
  JOURNEY_TYPE_OPTIONS,
  generateBookingReference,
  submitMockBooking,
  validateBooking,
  isBookingReady,
  isTripReady,
} from "./booking";

export type {
  BookingFormValues,
  BookingRecord,
  CreateBookingPayload,
  JourneyType,
  VehicleType,
  BookingStatus,
} from "./booking";

export { locationService } from "./location";
export type { PlaceSuggestion, LocationProviderId } from "./location";

export { distanceService } from "./distance";
export type { RouteEstimate, DistanceProviderId } from "./distance";

export { fareService, calculateFare } from "./fare";
export type { FareBreakdown, FareQuote, FareVehicleKey } from "./fare";

export { vehicleService, VEHICLE_FILTER_OPTIONS } from "./vehicle";
export type { VehicleFilterId, VehicleQuoteCard, QuotableVehicle } from "./vehicle";

export { validationService } from "./validation";
export { paymentService } from "./payment";
export { whatsappService } from "./whatsapp";
export { emailService } from "./email";
export { notificationService } from "./notification";
export { availabilityService } from "./availability";
