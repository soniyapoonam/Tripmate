import { FARE_RATE_CARDS } from "@/config/fare.config";
import type { FareVehicleKey } from "@/services/fare/fare.types";

/**
 * Driver allowance / bata — sourced from fare rate cards.
 */
export const driverChargesConfig = {
  getAllowancePerDay(vehicleKey: FareVehicleKey): number {
    const card = FARE_RATE_CARDS.find((item) => item.vehicleKey === vehicleKey);
    return card?.driverAllowancePerDay ?? 300;
  },
  /** Round-trip multiplies allowance days */
  roundTripDayMultiplier: 2,
} as const;

export type DriverChargesConfig = typeof driverChargesConfig;
