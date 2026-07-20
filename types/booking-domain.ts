/**
 * Canonical booking domain models for Laravel / Google / payment integration.
 * UI keeps using existing service types; these aliases + extensions stay stable.
 */

import type {
  BookingCustomer,
  BookingFormValues,
  BookingRecord,
  BookingStatus,
  CreateBookingPayload,
  JourneyType,
  VehicleType,
} from "@/services/booking/booking.types";
import type { FareBreakdown, FareQuote } from "@/services/fare";
import type { PaymentStatus } from "@/services/payment";
import type { QuotableVehicle, VehicleQuoteCard } from "@/services/vehicle";
import type { RouteEstimate } from "@/services/distance";
import type { ApiErrorResponse, ApiResponse, ApiSuccessResponse } from "@/types/api";

/** Customer — stable public alias */
export type Customer = BookingCustomer;

/** Vehicle catalog / quote card aliases */
export type Vehicle = QuotableVehicle;
export type QuotedVehicle = VehicleQuoteCard;

/**
 * Trip — route + schedule slice of a booking.
 * Independent of form UI shape for future API payloads.
 */
export interface Trip {
  pickupLocation: string;
  dropLocation: string;
  journeyType: JourneyType;
  pickupDate: string;
  pickupTime: string;
  returnDate?: string | null;
  returnTime?: string | null;
  passengerCount: number;
  luggageCount: number;
  distanceKm?: number | null;
  durationMinutes?: number | null;
  route?: RouteEstimate | null;
}

/** Fare — estimate + optional coupon */
export interface Fare {
  currency: "INR";
  estimatedTotal: number;
  breakdown?: FareBreakdown;
  couponCode?: string | null;
  isEstimate: boolean;
}

/** Payment — future gateway payload */
export interface Payment {
  id?: string;
  status: PaymentStatus;
  amountInr: number;
  provider?: "mock" | "razorpay" | "stripe" | "laravel" | null;
  checkoutUrl?: string | null;
}

/**
 * Frontend booking lifecycle state machine (central orchestration).
 * Distinct from backend BookingStatus (draft/pending/confirmed/…).
 */
export type BookingLifecycleState =
  | "idle"
  | "searching"
  | "availability_found"
  | "availability_not_found"
  | "vehicle_selected"
  | "customer_details"
  | "booking_processing"
  | "booking_success"
  | "booking_failed"
  | "cancelled";

export const BOOKING_LIFECYCLE_LABELS: Record<BookingLifecycleState, string> = {
  idle: "Idle",
  searching: "Searching",
  availability_found: "Availability Found",
  availability_not_found: "Availability Not Found",
  vehicle_selected: "Vehicle Selected",
  customer_details: "Customer Details",
  booking_processing: "Booking Processing",
  booking_success: "Booking Success",
  booking_failed: "Booking Failed",
  cancelled: "Cancelled",
};

/** Notification channels — future WhatsApp / Email / SMS / Push */
export type NotificationChannel = "whatsapp" | "email" | "sms" | "push";

export type NotificationStatus = "queued" | "sent" | "failed" | "skipped";

export interface Notification {
  id: string;
  bookingId: string;
  bookingReference?: string;
  channel: NotificationChannel;
  status: NotificationStatus;
  to: string;
  template?: string;
  createdAt: string;
  providerMessageId?: string;
}

/**
 * Aggregated Booking aggregate for future Laravel responses.
 */
export interface Booking {
  id: string;
  bookingReference: string;
  status: BookingStatus;
  lifecycle?: BookingLifecycleState;
  trip: Trip;
  customer: Customer;
  vehicleType: VehicleType | "";
  fare: Fare | null;
  payment?: Payment | null;
  couponCode?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type {
  BookingFormValues,
  BookingRecord,
  BookingStatus,
  CreateBookingPayload,
  JourneyType,
  VehicleType,
  FareBreakdown,
  FareQuote,
  PaymentStatus,
  ApiResponse,
  ApiSuccessResponse,
  ApiErrorResponse,
};

/** Map form values → Trip (no side effects) */
export function toTrip(form: BookingFormValues, route?: RouteEstimate | null): Trip {
  return {
    pickupLocation: form.pickupLocation,
    dropLocation: form.dropLocation,
    journeyType: form.journeyType,
    pickupDate: form.pickupDate,
    pickupTime: form.pickupTime,
    returnDate: form.returnDate || null,
    returnTime: form.returnTime || null,
    passengerCount: form.passengerCount,
    luggageCount: form.luggageCount,
    distanceKm: form.estimatedDistanceKm,
    durationMinutes: form.estimatedDurationMinutes,
    route: route ?? null,
  };
}

/** Map BookingRecord → Booking aggregate */
export function toBookingAggregate(record: BookingRecord): Booking {
  return {
    id: record.id,
    bookingReference: record.bookingReference,
    status: record.status,
    lifecycle:
      record.status === "confirmed"
        ? "booking_success"
        : record.status === "cancelled"
          ? "cancelled"
          : record.status === "completed"
            ? "booking_success"
            : record.status === "pending"
              ? "booking_processing"
              : "idle",
    trip: toTrip(record),
    customer: record.customer,
    vehicleType: record.vehicleType,
    fare:
      record.estimatedFareInr != null
        ? {
            currency: "INR",
            estimatedTotal: record.estimatedFareInr,
            isEstimate: true,
            couponCode: record.couponCode || null,
          }
        : null,
    payment: {
      status: "unpaid",
      amountInr: record.estimatedFareInr ?? 0,
      provider: null,
    },
    couponCode: record.couponCode || null,
    notes: record.customer.notes || null,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}
