"use client";

import { useCallback, useMemo } from "react";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { fareService } from "@/services/fare";
import type { FareInput, FareVehicleKey } from "@/services/fare";
import { fareConfig } from "@/config/fare.config";
import { fareRepository } from "@/repositories/fare.repository";

/**
 * Fare access hook — config-backed pricing, provider-agnostic.
 */
export function useFare() {
  const estimatedFareInr = useBookingStore((s) => s.form.estimatedFareInr);
  const vehicleType = useBookingStore((s) => s.form.vehicleType);
  const journeyType = useBookingStore((s) => s.form.journeyType);
  const pickupTime = useBookingStore((s) => s.form.pickupTime);
  const distanceKm = useBookingStore((s) => s.form.estimatedDistanceKm);
  const couponCode = useBookingStore((s) => s.form.couponCode);

  const calculate = useCallback((input: FareInput) => fareRepository.calculate(input), []);

  const formatInr = useCallback((amount: number) => fareService.formatInr(amount), []);

  const resolveCoupon = useCallback((code: string) => fareRepository.resolveCoupon(code), []);

  const rateCards = useMemo(() => fareConfig.getRateCards(), []);

  return {
    estimatedFareInr,
    vehicleType,
    journeyType,
    pickupTime,
    distanceKm,
    couponCode,
    rateCards,
    calculate,
    formatInr,
    resolveCoupon,
    getRateCard: (key: FareVehicleKey) => fareConfig.getRateCard(key),
  };
}
