import { fleet } from "@/content/fleet";
import { VEHICLE_DEFINITIONS } from "@/config/vehicle.config";
import type { QuotableVehicle } from "./vehicle.types";

/**
 * Quotable catalog — built from central vehicle config.
 * Prefer fleet CMS images when available; otherwise use config placeholders.
 */
export const QUOTABLE_VEHICLES: QuotableVehicle[] = VEHICLE_DEFINITIONS.map((definition) => {
  const fleetMatch = fleet.find(
    (entry) =>
      entry.slug === definition.id ||
      entry.slug === `maruti-${definition.id}` ||
      entry.slug === `toyota-${definition.id}` ||
      (definition.id === "dzire" && entry.slug === "maruti-dzire") ||
      (definition.id === "ertiga" && entry.slug === "maruti-ertiga") ||
      (definition.id === "innova-crysta" && entry.slug === "toyota-innova-crysta") ||
      (definition.id === "tempo-traveller" &&
        (entry.slug === "tempo-traveller" || entry.slug === "tempo")),
  );

  return {
    id: definition.id,
    bookingType: definition.bookingType,
    filterId: definition.id,
    name: definition.displayName,
    passengerCapacity: definition.passengers,
    luggageCapacity: definition.luggage,
    ac: definition.ac,
    image: fleetMatch?.image ?? definition.imagePlaceholder,
  };
});
