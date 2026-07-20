import { couponsConfig } from "@/config/coupons.config";
import { formatFareInr } from "./fare.calculator";
import type { FareInput, FareQuote, FareRateCard, FareVehicleKey } from "./fare.types";
import type { JourneyType } from "@/services/booking/booking.types";
import type { FareProvider } from "./fare.providers";
import { mockFareProvider } from "./fare.providers";

let activeProvider: FareProvider = mockFareProvider;

/**
 * Fare service — independent of distance providers / UI.
 * Pricing comes from config; swap provider implementation later.
 */
export const fareService = {
  getProviderId() {
    return activeProvider.id;
  },

  setProvider(provider: FareProvider) {
    activeProvider = provider;
  },

  getRateCards(): FareRateCard[] {
    return activeProvider.getRateCards();
  },

  calculate(input: FareInput, cards?: FareRateCard[]): FareQuote {
    return activeProvider.calculate(input, cards);
  },

  calculateForVehicles(input: {
    distanceKm: number;
    journeyType: JourneyType;
    pickupTime: string;
    vehicleKeys: FareVehicleKey[];
    discountAmount?: number;
    discountPercent?: number;
  }): FareQuote[] {
    return input.vehicleKeys.map((vehicleKey) =>
      activeProvider.calculate({
        distanceKm: input.distanceKm,
        journeyType: input.journeyType,
        pickupTime: input.pickupTime,
        vehicleKey,
        discountAmount: input.discountAmount,
        discountPercent: input.discountPercent,
      }),
    );
  },

  resolveCoupon(code: string): { discountAmount?: number; discountPercent?: number } | null {
    const rule = couponsConfig.resolve(code);
    if (!rule) return null;
    return {
      ...(rule.discountAmount != null ? { discountAmount: rule.discountAmount } : null),
      ...(rule.discountPercent != null ? { discountPercent: rule.discountPercent } : null),
    };
  },

  formatInr: formatFareInr,
};
