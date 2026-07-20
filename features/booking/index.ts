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

export { BookingWidget } from "./components/BookingWidget";
export type { BookingWidgetProps } from "./components/BookingWidget";
export { BookingFlowModal } from "./components/BookingFlowModal";
export { BookingForm } from "./components/BookingForm";
export type { BookingFormLayout, BookingFormProps } from "./components/BookingForm";
export { BookingSummary } from "./components/BookingSummary";
export { TripSummaryCard } from "./components/TripSummaryCard";
export { BookingSuccessModal } from "./components/BookingSuccessModal";
export { LocationAutocomplete } from "./components/LocationAutocomplete";
export { DatePicker } from "./components/DatePicker";
export { TimePicker } from "./components/TimePicker";
export { VehicleSelector } from "./components/VehicleSelector";
export { PassengerSelector } from "./components/PassengerSelector";
export { RouteSummaryCard } from "./components/RouteSummaryCard";
export { VehicleFilter } from "./components/VehicleFilter";
export { VehicleQuoteCards } from "./components/VehicleQuoteCards";
export { BookNowButton } from "./BookNowButton";
export { BookNowLink } from "./BookNowLink";
export { focusBookingForm } from "./focusBookingForm";
export { useBookingStore } from "./store/useBookingStore";
export { bookingEngine } from "./engine";
export type { BookingEngine } from "./engine";
export {
  useBooking,
  useBookingLifecycle,
  useBookingRepositories,
  useFare,
  useDistance,
  useAvailability,
  useVehicle,
  useCustomer,
} from "./hooks";
export { SmartBookingForm } from "./SmartBookingForm";
export type { SmartBookingFormProps, SmartBookingFormVariant } from "./SmartBookingForm";
