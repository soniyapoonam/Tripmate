import type { ImagePrompt } from "@/content/types";
import type { FareBreakdown } from "@/services/fare";
import type { VehicleType } from "@/services/booking/booking.types";

export type VehicleFilterId = VehicleType | "luxury" | "all";

export interface QuotableVehicle {
  id: string;
  /** Maps to booking vehicleType when selectable (luxury stays special) */
  bookingType: VehicleType | "luxury";
  filterId: Exclude<VehicleFilterId, "all">;
  name: string;
  passengerCapacity: number;
  luggageCapacity: number;
  ac: boolean;
  image: ImagePrompt;
}

export interface VehicleQuoteCard extends QuotableVehicle {
  fare: FareBreakdown;
}

export const VEHICLE_FILTER_OPTIONS: Array<{ id: VehicleFilterId; label: string }> = [
  { id: "all", label: "All" },
  { id: "sedan", label: "Sedan" },
  { id: "dzire", label: "Dzire" },
  { id: "ertiga", label: "Ertiga" },
  { id: "suv", label: "SUV" },
  { id: "innova-crysta", label: "Innova Crysta" },
  { id: "tempo-traveller", label: "Tempo Traveller" },
];
