import type {
  BookingFormValues,
  BookingQueryPrefill,
  CreateBookingPayload,
  JourneyType,
  MockBookingSubmitResult,
  VehicleType,
} from "./booking.types";
import { DEFAULT_BOOKING_VALUES, VEHICLE_TYPE_OPTIONS } from "./booking.types";
import { normalizeIndianPhone } from "./booking.validation";
import type { BookingProvider } from "./booking.providers";

const BOOKING_COUNTER_KEY = "tripmate-booking-counter";

function readCounter(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(BOOKING_COUNTER_KEY);
  const parsed = Number.parseInt(raw ?? "0", 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function writeCounter(value: number) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(BOOKING_COUNTER_KEY, String(value));
}

/** Generate TripMate booking ID: TM202600001 */
export function generateBookingReference(date = new Date()): string {
  const year = date.getFullYear();
  const next = readCounter() + 1;
  writeCounter(next);
  return `TM${year}${String(next).padStart(5, "0")}`;
}

export function generateBookingId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `bk_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
}

export function toCreateBookingPayload(values: BookingFormValues): CreateBookingPayload {
  const isRoundTrip = values.journeyType === "round-trip";

  return {
    pickup_location: values.pickupLocation.trim(),
    drop_location: values.dropLocation.trim(),
    journey_type: values.journeyType,
    pickup_date: values.pickupDate,
    pickup_time: values.pickupTime,
    return_date: isRoundTrip ? values.returnDate || null : null,
    return_time: isRoundTrip ? values.returnTime || null : null,
    passenger_count: values.passengerCount,
    luggage_count: values.luggageCount,
    vehicle_type: values.vehicleType as VehicleType,
    customer_name: values.customer.name.trim(),
    customer_phone: normalizeIndianPhone(values.customer.phone),
    customer_email: values.customer.email.trim().toLowerCase(),
    customer_notes: values.customer.notes.trim() || null,
    coupon_code: values.couponCode.trim() || null,
    payment_status: "unpaid",
    estimated_fare_inr: values.estimatedFareInr,
    estimated_distance_km: values.estimatedDistanceKm,
  };
}

/**
 * Mock submit — no backend call.
 * Simulates network latency for booking loading UX.
 */
export async function submitMockBooking(
  values: BookingFormValues,
): Promise<MockBookingSubmitResult> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  const now = new Date().toISOString();
  const payload = toCreateBookingPayload(values);
  const booking = {
    ...values,
    id: generateBookingId(),
    bookingReference: generateBookingReference(),
    status: "pending" as const,
    createdAt: now,
    updatedAt: now,
    customer: {
      ...values.customer,
      phone: normalizeIndianPhone(values.customer.phone),
      email: values.customer.email.trim().toLowerCase(),
    },
  };

  console.info("[TripMate Booking] Mock submit payload", payload);
  console.info("[TripMate Booking] Mock booking record", booking);

  return { booking, payload };
}

function parseVehicle(value: string | undefined): VehicleType | "" {
  if (!value) return "";
  const normalized = value.trim().toLowerCase().replace(/\s+/g, "-");
  const match = VEHICLE_TYPE_OPTIONS.find(
    (option) =>
      option.value === normalized || option.label.toLowerCase() === value.trim().toLowerCase(),
  );
  return match?.value ?? "";
}

function parseJourney(value: string | undefined): JourneyType | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase().replace(/\s+/g, "-");
  if (normalized === "one-way" || normalized === "oneway" || normalized === "one_way") {
    return "one-way";
  }
  if (normalized === "round-trip" || normalized === "roundtrip" || normalized === "round_trip") {
    return "round-trip";
  }
  return null;
}

/** Map URL query params → partial booking form values. */
export function prefillFromQuery(params: BookingQueryPrefill): Partial<BookingFormValues> {
  const next: Partial<BookingFormValues> = {};

  if (params.pickup?.trim()) next.pickupLocation = params.pickup.trim();
  if (params.drop?.trim()) next.dropLocation = params.drop.trim();

  const journey = parseJourney(params.journey ?? params.tripType);
  if (journey) next.journeyType = journey;

  const pickupDate = params.pickupDate ?? params.date;
  if (pickupDate?.trim()) next.pickupDate = pickupDate.trim();

  const pickupTime = params.pickupTime ?? params.time;
  if (pickupTime?.trim()) next.pickupTime = pickupTime.trim();

  if (params.returnDate?.trim()) next.returnDate = params.returnDate.trim();
  if (params.returnTime?.trim()) next.returnTime = params.returnTime.trim();

  const vehicle = parseVehicle(params.vehicle);
  if (vehicle) next.vehicleType = vehicle;

  if (params.passengers) {
    const count = Number.parseInt(params.passengers, 10);
    if (!Number.isNaN(count) && count >= 1 && count <= 20) {
      next.passengerCount = count;
    }
  }

  if (params.luggage) {
    const count = Number.parseInt(params.luggage, 10);
    if (!Number.isNaN(count) && count >= 0 && count <= 20) {
      next.luggageCount = count;
    }
  }

  const customer = { ...DEFAULT_BOOKING_VALUES.customer };
  let hasCustomer = false;
  if (params.name?.trim()) {
    customer.name = params.name.trim();
    hasCustomer = true;
  }
  if (params.phone?.trim()) {
    customer.phone = params.phone.trim();
    hasCustomer = true;
  }
  if (params.email?.trim()) {
    customer.email = params.email.trim();
    hasCustomer = true;
  }
  if (params.notes?.trim()) {
    customer.notes = params.notes.trim();
    hasCustomer = true;
  }
  if (hasCustomer) next.customer = customer;

  return next;
}

/** Mock booking provider — uses local implementations above */
export const mockBookingProvider: BookingProvider = {
  id: "mock",
  submit: submitMockBooking,
  toPayload: toCreateBookingPayload,
  generateReference: generateBookingReference,
  generateId: generateBookingId,
  prefillFromQuery,
};

let activeBookingProvider: BookingProvider = mockBookingProvider;

/**
 * Domain service — UI / store may call named helpers or this facade.
 * Swap provider for Laravel later without changing UI.
 */
export const bookingService = {
  getProviderId() {
    return activeBookingProvider.id;
  },

  setProvider(provider: BookingProvider) {
    activeBookingProvider = provider;
  },

  generateBookingReference(date?: Date) {
    return activeBookingProvider.generateReference(date);
  },

  generateBookingId() {
    return activeBookingProvider.generateId();
  },

  toCreateBookingPayload(values: BookingFormValues) {
    return activeBookingProvider.toPayload(values);
  },

  submitMockBooking(values: BookingFormValues) {
    return activeBookingProvider.submit(values);
  },

  prefillFromQuery(params: BookingQueryPrefill) {
    return activeBookingProvider.prefillFromQuery(params);
  },
};
