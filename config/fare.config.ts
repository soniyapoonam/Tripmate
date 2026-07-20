import type { FareRateCard, FareVehicleKey } from "@/services/fare/fare.types";

/**
 * Fare rules + vehicle rate cards — single source of truth for pricing.
 * Supports base, per-km, minimum, night, tax, toll, coupon, seasonal, surge.
 */
export const FARE_RATE_CARDS: FareRateCard[] = [
  {
    vehicleKey: "sedan",
    baseFare: 499,
    perKmRate: 20,
    minimumFare: 999,
    nightChargePercent: 10,
    driverAllowancePerDay: 300,
    stateTaxPercent: 5,
    tollPerKm: 0.8,
  },
  {
    vehicleKey: "dzire",
    baseFare: 549,
    perKmRate: 18,
    minimumFare: 999,
    nightChargePercent: 10,
    driverAllowancePerDay: 300,
    stateTaxPercent: 5,
    tollPerKm: 0.8,
  },
  {
    vehicleKey: "ertiga",
    baseFare: 799,
    perKmRate: 22,
    minimumFare: 1299,
    nightChargePercent: 12,
    driverAllowancePerDay: 400,
    stateTaxPercent: 5,
    tollPerKm: 1,
  },
  {
    vehicleKey: "suv",
    baseFare: 899,
    perKmRate: 28,
    minimumFare: 1499,
    nightChargePercent: 12,
    driverAllowancePerDay: 400,
    stateTaxPercent: 5,
    tollPerKm: 1.1,
  },
  {
    vehicleKey: "innova-crysta",
    baseFare: 1099,
    perKmRate: 32,
    minimumFare: 1799,
    nightChargePercent: 12,
    driverAllowancePerDay: 500,
    stateTaxPercent: 5,
    tollPerKm: 1.2,
  },
  {
    vehicleKey: "tempo-traveller",
    baseFare: 1999,
    perKmRate: 38,
    minimumFare: 3499,
    nightChargePercent: 12,
    driverAllowancePerDay: 700,
    stateTaxPercent: 5,
    tollPerKm: 1.5,
  },
  {
    vehicleKey: "luxury",
    baseFare: 1499,
    perKmRate: 40,
    minimumFare: 2499,
    nightChargePercent: 15,
    driverAllowancePerDay: 600,
    stateTaxPercent: 5,
    tollPerKm: 1.4,
  },
];

/** Seasonal multipliers — inactive until dates configured (future) */
export const seasonalPricingConfig = {
  enabled: false,
  rules: [] as Array<{
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    multiplier: number;
    active: boolean;
  }>,
  resolveMultiplier(isoDate: string): number {
    if (!seasonalPricingConfig.enabled) return 1;
    const rule = seasonalPricingConfig.rules.find(
      (item) => item.active && isoDate >= item.startDate && isoDate <= item.endDate,
    );
    return rule?.multiplier ?? 1;
  },
};

/** Surge pricing — future demand engine */
export const surgePricingConfig = {
  enabled: false,
  defaultMultiplier: 1,
  resolveMultiplier(): number {
    if (!surgePricingConfig.enabled) return 1;
    return surgePricingConfig.defaultMultiplier;
  },
};

export const fareConfig = {
  currency: "INR" as const,
  rateCards: FARE_RATE_CARDS,
  seasonal: seasonalPricingConfig,
  surge: surgePricingConfig,
  getRateCards(): FareRateCard[] {
    return FARE_RATE_CARDS;
  },
  getRateCard(vehicleKey: FareVehicleKey): FareRateCard | undefined {
    return FARE_RATE_CARDS.find((card) => card.vehicleKey === vehicleKey);
  },
} as const;

export type FareConfig = typeof fareConfig;
