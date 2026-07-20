import { QUOTABLE_VEHICLES } from "./vehicle.catalog";
import {
  checkMockVehicleAvailability,
  type VehicleAvailabilityRequest,
  type VehicleAvailabilityResult,
} from "./vehicle.availability";
import type { QuotableVehicle } from "./vehicle.types";

export type VehicleProviderId = "mock" | "laravel";

export interface VehicleProvider {
  readonly id: VehicleProviderId;
  listCatalog(): QuotableVehicle[];
  checkAvailability(request: VehicleAvailabilityRequest): Promise<VehicleAvailabilityResult>;
}

export const mockVehicleProvider: VehicleProvider = {
  id: "mock",
  listCatalog() {
    return QUOTABLE_VEHICLES;
  },
  async checkAvailability(request) {
    await new Promise((resolve) => setTimeout(resolve, 320));
    return checkMockVehicleAvailability(QUOTABLE_VEHICLES, request);
  },
};

export function createLaravelVehicleProvider(): VehicleProvider {
  return {
    id: "laravel",
    listCatalog() {
      throw new Error("Laravel vehicle provider not connected yet.");
    },
    async checkAvailability() {
      throw new Error("Laravel vehicle provider not connected yet.");
    },
  };
}
