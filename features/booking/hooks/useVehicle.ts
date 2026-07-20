"use client";

import { useCallback, useMemo } from "react";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { vehicleRepository } from "@/repositories/vehicle.repository";
import { vehicleConfig } from "@/config/vehicle.config";
import type { VehicleQuoteCard } from "@/services/vehicle";

/**
 * Vehicle catalog / selection hook.
 */
export function useVehicle() {
  const vehicleType = useBookingStore((s) => s.form.vehicleType);
  const setVehicleType = useBookingStore((s) => s.setVehicleType);
  const selectedQuoteVehicleId = useBookingStore((s) => s.selectedQuoteVehicleId);
  const selectQuotedVehicle = useBookingStore((s) => s.selectQuotedVehicle);
  const quoteVehicles = useBookingStore((s) => s.quote.vehicles);
  const filter = useBookingStore((s) => s.quote.filter);
  const setVehicleFilter = useBookingStore((s) => s.setVehicleFilter);

  const catalog = useMemo(() => vehicleRepository.listPublicCatalog(), []);
  const definitions = useMemo(() => vehicleConfig.getPublicDefinitions(), []);

  const selectedVehicle = useMemo(
    () => quoteVehicles.find((item) => item.id === selectedQuoteVehicleId) ?? null,
    [quoteVehicles, selectedQuoteVehicleId],
  );

  const select = useCallback(
    (card: VehicleQuoteCard) => {
      selectQuotedVehicle(card);
    },
    [selectQuotedVehicle],
  );

  return {
    vehicleType,
    setVehicleType,
    selectedQuoteVehicleId,
    selectedVehicle,
    quoteVehicles,
    catalog,
    definitions,
    filter,
    setVehicleFilter,
    select,
  };
}
