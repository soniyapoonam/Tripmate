import type { JourneyType, VehicleType } from "@/services/booking/booking.types";

/**
 * Fare engine types — composition, not hardcoded totals.
 */

export type FareVehicleKey = VehicleType | "luxury";

export interface FareRateCard {
  vehicleKey: FareVehicleKey;
  baseFare: number;
  perKmRate: number;
  /** Floor for estimated total after discounts */
  minimumFare: number;
  /** Percent of (base + distance) applied overnight */
  nightChargePercent: number;
  driverAllowancePerDay: number;
  stateTaxPercent: number;
  /** Soft toll estimate per km (placeholder until live tolls) */
  tollPerKm: number;
}

export interface FareInput {
  distanceKm: number;
  vehicleKey: FareVehicleKey;
  journeyType: JourneyType;
  pickupTime: string;
  /** Optional promo — future Laravel / coupon engine */
  discountAmount?: number;
  discountPercent?: number;
}

export interface FareBreakdown {
  baseFare: number;
  perKmRate: number;
  distanceFare: number;
  nightCharges: number;
  driverAllowance: number;
  stateTax: number;
  tollCharges: number;
  discount: number;
  estimatedTotal: number;
  currency: "INR";
  isEstimate: boolean;
}

export interface FareQuote {
  vehicleKey: FareVehicleKey;
  breakdown: FareBreakdown;
}
