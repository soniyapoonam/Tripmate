import { z } from "zod";

import {
  JOURNEY_TYPE_OPTIONS,
  VEHICLE_TYPE_OPTIONS,
  type BookingFormValues,
  type JourneyType,
  type VehicleType,
} from "./booking.types";

const vehicleValues = VEHICLE_TYPE_OPTIONS.map((option) => option.value) as [
  VehicleType,
  ...VehicleType[],
];

const journeyValues = JOURNEY_TYPE_OPTIONS.map((option) => option.value) as [
  JourneyType,
  ...JourneyType[],
];

/** Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6–9 */
export const INDIAN_MOBILE_REGEX = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;

export function todayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function normalizeIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

const customerSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .refine((value) => INDIAN_MOBILE_REGEX.test(value.replace(/\s+/g, "")), {
      message: "Enter a valid Indian mobile number",
    }),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  notes: z.string(),
});

const tripFieldsSchema = z.object({
  pickupLocation: z.string().trim().min(2, "Pickup location is required"),
  dropLocation: z.string().trim().min(2, "Drop location is required"),
  journeyType: z.enum(journeyValues),
  pickupDate: z
    .string()
    .min(1, "Pickup date is required")
    .refine((value) => value >= todayIsoDate(), {
      message: "Pickup date cannot be in the past",
    }),
  pickupTime: z.string().min(1, "Pickup time is required"),
  returnDate: z.string(),
  returnTime: z.string(),
  passengerCount: z.number().int().min(1, "At least 1 passenger").max(20),
  luggageCount: z.number().int().min(0).max(20),
  vehicleType: z.union([z.literal(""), z.enum(vehicleValues)]),
});

function refineTripRules(
  data: z.infer<typeof tripFieldsSchema>,
  ctx: z.RefinementCtx,
) {
  if (
    data.pickupLocation.trim().toLowerCase() === data.dropLocation.trim().toLowerCase() &&
    data.pickupLocation.trim().length > 0
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["dropLocation"],
      message: "Pickup and drop cannot be the same",
    });
  }

  if (!data.vehicleType) {
    ctx.addIssue({
      code: "custom",
      path: ["vehicleType"],
      message: "Vehicle is required",
    });
  }

  if (data.journeyType === "round-trip") {
    if (!data.returnDate) {
      ctx.addIssue({
        code: "custom",
        path: ["returnDate"],
        message: "Return date is required for round trips",
      });
    } else if (data.returnDate < data.pickupDate) {
      ctx.addIssue({
        code: "custom",
        path: ["returnDate"],
        message: "Return date cannot be before pickup date",
      });
    }
    if (!data.returnTime) {
      ctx.addIssue({
        code: "custom",
        path: ["returnTime"],
        message: "Return time is required for round trips",
      });
    }
  }
}

export const bookingTripSchema = tripFieldsSchema.superRefine(refineTripRules);

export const bookingFullSchema = tripFieldsSchema
  .extend({
    customer: customerSchema,
    couponCode: z.string(),
    estimatedDistanceKm: z.number().nullable(),
    estimatedDurationMinutes: z.number().nullable(),
    estimatedFareInr: z.number().nullable(),
  })
  .superRefine(refineTripRules);

export type BookingFieldErrors = Partial<
  Record<
    | keyof BookingFormValues
    | "customer.name"
    | "customer.phone"
    | "customer.email"
    | "customer.notes",
    string
  >
>;

export type BookingValidationMode = "trip" | "full";

export interface BookingValidationResult {
  success: boolean;
  errors: BookingFieldErrors;
}

function flattenZodErrors(error: z.ZodError): BookingFieldErrors {
  const errors: BookingFieldErrors = {};
  for (const issue of error.issues) {
    const path = issue.path.join(".");
    if (!path) continue;
    if (!(path in errors)) {
      errors[path as keyof BookingFieldErrors] = issue.message;
    }
  }
  return errors;
}

/** Trip-only validation (Hero compact form). */
export function validateBookingTrip(values: BookingFormValues): BookingValidationResult {
  const parsed = bookingTripSchema.safeParse({
    pickupLocation: values.pickupLocation,
    dropLocation: values.dropLocation,
    journeyType: values.journeyType,
    pickupDate: values.pickupDate,
    pickupTime: values.pickupTime,
    returnDate: values.returnDate,
    returnTime: values.returnTime,
    passengerCount: values.passengerCount,
    luggageCount: values.luggageCount,
    vehicleType: values.vehicleType,
  });

  if (parsed.success) {
    return { success: true, errors: {} };
  }
  return { success: false, errors: flattenZodErrors(parsed.error) };
}

/** Full booking validation including customer (Book Now page). */
export function validateBookingFull(values: BookingFormValues): BookingValidationResult {
  const parsed = bookingFullSchema.safeParse(values);
  if (parsed.success) {
    return { success: true, errors: {} };
  }
  return { success: false, errors: flattenZodErrors(parsed.error) };
}

export function validateBooking(
  values: BookingFormValues,
  mode: BookingValidationMode,
): BookingValidationResult {
  return mode === "trip" ? validateBookingTrip(values) : validateBookingFull(values);
}

export function isTripReady(values: BookingFormValues): boolean {
  return validateBookingTrip(values).success;
}

export function isBookingReady(values: BookingFormValues): boolean {
  return validateBookingFull(values).success;
}

/** @deprecated Prefer isBookingReady / isTripReady */
export function isBookingFormComplete(values: BookingFormValues): boolean {
  return isTripReady(values);
}
