import { calculateFare as calculateFareFromEngine, formatFareInr } from "@/services/fare";
import type { FareInput, FareQuote, FareRateCard } from "@/services/fare";
import { FARE_RATE_CARDS } from "@/config/fare.config";
import { distanceService } from "@/services/distance";
import { findMockRoute } from "@/services/distance/distance.providers";
import { validateBooking } from "@/services/booking";
import type { BookingFormValues } from "@/services/booking";

/** Calculate fare from config rate cards (no hardcoded vehicle prices). */
export function calculateFare(
  input: FareInput,
  cards: FareRateCard[] = FARE_RATE_CARDS,
): FareQuote {
  return calculateFareFromEngine(input, cards);
}

/** Lookup mock route distance (km). Null when route not found. */
export function calculateDistance(pickup: string, drop: string): number | null {
  return findMockRoute(pickup, drop)?.distanceKm ?? null;
}

/** Lookup mock trip duration (minutes). Null when route not found. */
export function calculateTripTime(pickup: string, drop: string): number | null {
  return findMockRoute(pickup, drop)?.durationMinutes ?? null;
}

export function formatPrice(amountInr: number): string {
  return formatFareInr(amountInr);
}

export function formatDistance(km: number): string {
  return distanceService.formatDistance(km);
}

export function formatDuration(minutes: number): string {
  return distanceService.formatDuration(minutes);
}

export function validateTrip(values: BookingFormValues) {
  return validateBooking(values, "trip");
}

/** Estimate arrival ISO datetime from pickup date/time + duration minutes. */
export function estimateArrival(input: {
  pickupDate: string;
  pickupTime: string;
  durationMinutes: number;
}): string | null {
  if (!input.pickupDate || !input.pickupTime || input.durationMinutes < 0) return null;
  const start = new Date(`${input.pickupDate}T${input.pickupTime}:00`);
  if (Number.isNaN(start.getTime())) return null;
  start.setMinutes(start.getMinutes() + input.durationMinutes);
  return start.toISOString();
}
