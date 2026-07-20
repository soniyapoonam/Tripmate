import { fareService } from "@/services/fare";
import type { FareInput, FareQuote, FareVehicleKey } from "@/services/fare";
import type { JourneyType } from "@/services/booking";
import { fareConfig } from "@/config/fare.config";

/**
 * Fare repository — all pricing goes through fareService.
 */
export const fareRepository = {
  getRateCards() {
    return fareConfig.getRateCards();
  },

  calculate(input: FareInput): FareQuote {
    return fareService.calculate(input);
  },

  calculateForVehicles(input: {
    distanceKm: number;
    journeyType: JourneyType;
    pickupTime: string;
    vehicleKeys: FareVehicleKey[];
    discountAmount?: number;
    discountPercent?: number;
  }): FareQuote[] {
    return fareService.calculateForVehicles(input);
  },

  resolveCoupon(code: string) {
    return fareService.resolveCoupon(code);
  },

  formatInr(amount: number) {
    return fareService.formatInr(amount);
  },
};
