import { fareService } from "@/services/fare";
import type { FareVehicleKey } from "@/services/fare";
import type { JourneyType, VehicleType } from "@/services/booking/booking.types";
import type { VehicleAvailabilityRequest, VehicleAvailabilityResult } from "./vehicle.availability";
import type {
  QuotableVehicle,
  VehicleFilterId,
  VehicleQuoteCard,
} from "./vehicle.types";
import type { VehicleProvider } from "./vehicle.providers";
import { mockVehicleProvider } from "./vehicle.providers";

function toFareKey(bookingType: QuotableVehicle["bookingType"]): FareVehicleKey {
  return bookingType;
}

let activeProvider: VehicleProvider = mockVehicleProvider;

/**
 * Vehicle matching service — independent of UI.
 * Catalog/availability via VehicleProvider (mock → Laravel later).
 */
export const vehicleService = {
  getProviderId() {
    return activeProvider.id;
  },

  setProvider(provider: VehicleProvider) {
    activeProvider = provider;
  },

  listCatalog(): QuotableVehicle[] {
    return activeProvider.listCatalog();
  },

  filterCatalog(filter: VehicleFilterId): QuotableVehicle[] {
    const catalog = activeProvider.listCatalog();
    if (filter === "all") return catalog;
    return catalog.filter((vehicle) => vehicle.filterId === filter);
  },

  async checkAvailability(
    request: VehicleAvailabilityRequest,
  ): Promise<VehicleAvailabilityResult> {
    return activeProvider.checkAvailability(request);
  },

  matchVehicles(input: {
    distanceKm: number;
    journeyType: JourneyType;
    pickupTime: string;
    pickupDate?: string;
    filter?: VehicleFilterId;
    passengerCount?: number;
    discountAmount?: number;
    discountPercent?: number;
    availableVehicleIds?: string[] | null;
  }): VehicleQuoteCard[] {
    const catalog = vehicleService.filterCatalog(input.filter ?? "all");
    const capacityOk = catalog.filter((vehicle) =>
      input.passengerCount ? vehicle.passengerCapacity >= input.passengerCount : true,
    );

    const availabilityOk =
      input.availableVehicleIds == null
        ? capacityOk
        : capacityOk.filter((vehicle) => input.availableVehicleIds!.includes(vehicle.id));

    if (availabilityOk.length === 0) {
      return [];
    }

    const quotes = fareService.calculateForVehicles({
      distanceKm: input.distanceKm,
      journeyType: input.journeyType,
      pickupTime: input.pickupTime,
      vehicleKeys: availabilityOk.map((vehicle) => toFareKey(vehicle.bookingType)),
      discountAmount: input.discountAmount,
      discountPercent: input.discountPercent,
    });

    const cards: VehicleQuoteCard[] = availabilityOk.map((vehicle) => {
      const quote = quotes.find((item) => item.vehicleKey === toFareKey(vehicle.bookingType));
      if (!quote) {
        throw new Error(`Missing fare quote for ${vehicle.id}`);
      }
      return { ...vehicle, fare: quote.breakdown };
    });

    return cards.sort((a, b) => a.fare.estimatedTotal - b.fare.estimatedTotal);
  },

  toBookingVehicleType(bookingType: QuotableVehicle["bookingType"]): VehicleType | "" {
    if (bookingType === "luxury") {
      return "innova-crysta";
    }
    return bookingType;
  },
};
