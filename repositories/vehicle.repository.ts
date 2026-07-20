import { vehicleService } from "@/services/vehicle";
import type {
  VehicleAvailabilityRequest,
  VehicleAvailabilityResult,
  VehicleFilterId,
  VehicleQuoteCard,
} from "@/services/vehicle";
import type { JourneyType } from "@/services/booking";
import { vehicleConfig } from "@/config/vehicle.config";

/**
 * Vehicle repository — catalog, availability, fare-matched quotes via services.
 */
export const vehicleRepository = {
  listCatalog() {
    return vehicleService.listCatalog();
  },

  listPublicCatalog() {
    const hidden = vehicleConfig.hideFromPublicQuote as readonly string[];
    return vehicleService.listCatalog().filter((vehicle) => !hidden.includes(vehicle.id));
  },

  filterCatalog(filter: VehicleFilterId) {
    return vehicleService.filterCatalog(filter);
  },

  async checkAvailability(
    request: VehicleAvailabilityRequest,
  ): Promise<VehicleAvailabilityResult> {
    return vehicleService.checkAvailability(request);
  },

  matchVehicles(input: {
    distanceKm: number;
    journeyType: JourneyType;
    pickupTime: string;
    pickupDate?: string;
    filter?: VehicleFilterId;
    passengerCount?: number;
    availableVehicleIds?: string[] | null;
    discountAmount?: number;
    discountPercent?: number;
  }): VehicleQuoteCard[] {
    return vehicleService.matchVehicles(input);
  },
};
