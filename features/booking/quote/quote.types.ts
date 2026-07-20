import type { RouteEstimate } from "@/services/distance";
import type { VehicleFilterId, VehicleQuoteCard } from "@/services/vehicle";

export type QuoteStatus = "idle" | "loading" | "ready" | "error";

export interface BookingQuoteState {
  status: QuoteStatus;
  route: RouteEstimate | null;
  vehicles: VehicleQuoteCard[];
  filter: VehicleFilterId;
  message: string | null;
}

export const DEFAULT_QUOTE_STATE: BookingQuoteState = {
  status: "idle",
  route: null,
  vehicles: [],
  filter: "all",
  message: null,
};
