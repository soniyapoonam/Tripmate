import { FARE_RATE_CARDS } from "@/config/fare.config";
import { calculateFare } from "./fare.calculator";
import type { FareInput, FareQuote, FareRateCard } from "./fare.types";

export type FareProviderId = "mock" | "config" | "laravel";

export interface FareProvider {
  readonly id: FareProviderId;
  getRateCards(): FareRateCard[];
  calculate(input: FareInput, cards?: FareRateCard[]): FareQuote;
}

/**
 * Mock/config fare provider — reads rate cards from fare.config.
 * Later: Laravel fare engine adapter in a new implementation file.
 */
export const mockFareProvider: FareProvider = {
  id: "config",
  getRateCards() {
    return FARE_RATE_CARDS;
  },
  calculate(input, cards = FARE_RATE_CARDS) {
    return calculateFare(input, cards);
  },
};

export function createLaravelFareProvider(): FareProvider {
  return {
    id: "laravel",
    getRateCards() {
      throw new Error("Laravel fare provider not connected yet.");
    },
    calculate() {
      throw new Error("Laravel fare provider not connected yet.");
    },
  };
}
