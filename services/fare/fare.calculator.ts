import { FARE_RATE_CARDS, fareConfig } from "@/config/fare.config";
import { nightChargesConfig } from "@/config/night-charges.config";
import type { FareInput, FareQuote, FareRateCard, FareVehicleKey } from "./fare.types";

/** @deprecated Prefer fareConfig.getRateCards() — kept for backward-compatible imports */
export const DEFAULT_FARE_RATE_CARDS: FareRateCard[] = FARE_RATE_CARDS;

function roundInr(value: number): number {
  return Math.round(value);
}

export function getRateCard(
  vehicleKey: FareVehicleKey,
  cards: FareRateCard[] = FARE_RATE_CARDS,
): FareRateCard {
  const card = cards.find((item) => item.vehicleKey === vehicleKey);
  if (!card) {
    throw new Error(`No fare rate card for vehicle: ${vehicleKey}`);
  }
  return card;
}

/**
 * Fare calculator:
 * Base + Per KM + Night + Driver + Tax + Toll − Discount
 * then seasonal/surge multipliers + minimum fare floor.
 * All rates from config — never hardcode in UI.
 */
export function calculateFare(
  input: FareInput,
  cards: FareRateCard[] = FARE_RATE_CARDS,
): FareQuote {
  const card = getRateCard(input.vehicleKey, cards);
  const multiplier = input.journeyType === "round-trip" ? 2 : 1;
  const billableKm = input.distanceKm * multiplier;

  const baseFare = card.baseFare * multiplier;
  const distanceFare = billableKm * card.perKmRate;
  const subtotal = baseFare + distanceFare;

  const nightCharges = nightChargesConfig.isNightPickup(input.pickupTime)
    ? subtotal * (card.nightChargePercent / 100)
    : 0;

  const driverAllowance =
    card.driverAllowancePerDay * (input.journeyType === "round-trip" ? 2 : 1);

  const tollCharges = billableKm * card.tollPerKm;

  const taxable = subtotal + nightCharges + driverAllowance + tollCharges;
  const stateTax = taxable * (card.stateTaxPercent / 100);

  const beforeDiscount = taxable + stateTax;
  const percentDiscount = input.discountPercent
    ? beforeDiscount * (input.discountPercent / 100)
    : 0;
  const flatDiscount = input.discountAmount ?? 0;
  const discount = Math.min(beforeDiscount, percentDiscount + flatDiscount);

  let estimatedTotal = beforeDiscount - discount;

  const seasonal = fareConfig.seasonal.resolveMultiplier("");
  const surge = fareConfig.surge.resolveMultiplier();
  estimatedTotal *= seasonal * surge;

  const minimum = card.minimumFare * multiplier;
  estimatedTotal = Math.max(estimatedTotal, minimum);

  return {
    vehicleKey: input.vehicleKey,
    breakdown: {
      baseFare: roundInr(baseFare),
      perKmRate: card.perKmRate,
      distanceFare: roundInr(distanceFare),
      nightCharges: roundInr(nightCharges),
      driverAllowance: roundInr(driverAllowance),
      stateTax: roundInr(stateTax),
      tollCharges: roundInr(tollCharges),
      discount: roundInr(discount),
      estimatedTotal: roundInr(estimatedTotal),
      currency: "INR",
      isEstimate: true,
    },
  };
}

export function formatFareInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
