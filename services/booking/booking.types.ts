/**
 * Booking domain types — Laravel API–ready.
 * Extension points: Distance API, Fare Calculator, Coupons, Payment, Admin, WhatsApp.
 */

export type BookingStatus =
  | "draft"
  | "pending"
  | "confirmed"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled";

export type JourneyType = "one-way" | "round-trip";

/** @deprecated Prefer JourneyType */
export type TripType = JourneyType;

export type VehicleType =
  | "sedan"
  | "dzire"
  | "ertiga"
  | "suv"
  | "innova-crysta"
  | "tempo-traveller";

/** @deprecated Prefer VehicleType */
export type VehicleTypeOption = VehicleType;

export interface BookingCustomer {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

export interface BookingFormValues {
  pickupLocation: string;
  dropLocation: string;
  journeyType: JourneyType;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  passengerCount: number;
  luggageCount: number;
  vehicleType: VehicleType | "";
  customer: BookingCustomer;
  /** Future: coupon / promo code */
  couponCode: string;
  /** Future: Google Distance Matrix */
  estimatedDistanceKm: number | null;
  estimatedDurationMinutes: number | null;
  /** Future: Fare Calculator */
  estimatedFareInr: number | null;
}

export interface BookingRecord extends BookingFormValues {
  id: string;
  bookingReference: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BookingFareEstimate {
  distanceKm?: number;
  durationMinutes?: number;
  estimatedFare?: number;
  currency?: "INR";
  breakdown?: {
    baseFare?: number;
    distanceFare?: number;
    taxes?: number;
    discount?: number;
  };
}

export interface BookingAvailabilityResult {
  available: boolean;
  message?: string;
  vehicleType?: VehicleType;
}

export interface CreateBookingPayload {
  pickup_location: string;
  drop_location: string;
  journey_type: JourneyType;
  pickup_date: string;
  pickup_time: string;
  return_date: string | null;
  return_time: string | null;
  passenger_count: number;
  luggage_count: number;
  vehicle_type: VehicleType;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_notes: string | null;
  coupon_code: string | null;
  /** Future payment / admin fields */
  payment_status?: "unpaid" | "pending" | "paid" | "refunded";
  estimated_fare_inr?: number | null;
  estimated_distance_km?: number | null;
}

export interface MockBookingSubmitResult {
  booking: BookingRecord;
  payload: CreateBookingPayload;
}

export interface BookingQueryPrefill {
  pickup?: string;
  drop?: string;
  journey?: string;
  tripType?: string;
  date?: string;
  pickupDate?: string;
  time?: string;
  pickupTime?: string;
  returnDate?: string;
  returnTime?: string;
  vehicle?: string;
  passengers?: string;
  luggage?: string;
  name?: string;
  phone?: string;
  email?: string;
  notes?: string;
}

export const BOOKING_FORM_ID = "smart-booking-form";
export const BOOKING_PICKUP_FIELD_ID = "booking-pickup";

export const DEFAULT_CUSTOMER: BookingCustomer = {
  name: "",
  phone: "",
  email: "",
  notes: "",
};

export const DEFAULT_BOOKING_VALUES: BookingFormValues = {
  pickupLocation: "",
  dropLocation: "",
  journeyType: "one-way",
  pickupDate: "",
  pickupTime: "",
  returnDate: "",
  returnTime: "",
  passengerCount: 1,
  luggageCount: 0,
  vehicleType: "",
  customer: { ...DEFAULT_CUSTOMER },
  couponCode: "",
  estimatedDistanceKm: null,
  estimatedDurationMinutes: null,
  estimatedFareInr: null,
};

export const JOURNEY_TYPE_OPTIONS: Array<{ value: JourneyType; label: string }> = [
  { value: "one-way", label: "One Way" },
  { value: "round-trip", label: "Round Trip" },
];

/** @deprecated Prefer JOURNEY_TYPE_OPTIONS */
export const TRIP_TYPE_OPTIONS = JOURNEY_TYPE_OPTIONS;

export const VEHICLE_TYPE_OPTIONS: Array<{ value: VehicleType; label: string }> = [
  { value: "sedan", label: "Sedan" },
  { value: "dzire", label: "Dzire" },
  { value: "ertiga", label: "Ertiga" },
  { value: "suv", label: "SUV" },
  { value: "innova-crysta", label: "Innova Crysta" },
  { value: "tempo-traveller", label: "Tempo Traveller" },
];

export function getVehicleLabel(vehicleType: VehicleType | ""): string {
  if (!vehicleType) return "—";
  return VEHICLE_TYPE_OPTIONS.find((option) => option.value === vehicleType)?.label ?? vehicleType;
}

export function getJourneyLabel(journeyType: JourneyType): string {
  return JOURNEY_TYPE_OPTIONS.find((option) => option.value === journeyType)?.label ?? journeyType;
}
