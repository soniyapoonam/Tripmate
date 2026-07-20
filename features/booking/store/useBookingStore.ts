"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { ensureBookingProvidersBootstrapped } from "@/lib/providers/bootstrap";
import {
  DEFAULT_BOOKING_VALUES,
  type BookingFormValues,
  type BookingQueryPrefill,
  type BookingRecord,
  type JourneyType,
  type VehicleType,
  prefillFromQuery,
} from "@/services/booking";
import type { VehicleFilterId, VehicleQuoteCard } from "@/services/vehicle";
import { DEFAULT_QUOTE_STATE, type BookingQuoteState } from "@/features/booking/quote/quote.types";
import { bookingEngine } from "@/features/booking/engine/bookingEngine";
import { vehicleService } from "@/services/vehicle";

ensureBookingProvidersBootstrapped();

export type BookingFlowStep = "quote" | "customer" | "success";

interface BookingStore {
  form: BookingFormValues;
  quote: BookingQuoteState;
  lastSubmitted: BookingRecord | null;
  selectedQuoteVehicleId: string | null;
  flowOpen: boolean;
  flowStep: BookingFlowStep;
  isSubmitting: boolean;
  /** Central lifecycle flags (Hero + /book-now share this store) */
  cancelled: boolean;
  submitFailed: boolean;
  setField: <K extends keyof BookingFormValues>(key: K, value: BookingFormValues[K]) => void;
  setCustomerField: <K extends keyof BookingFormValues["customer"]>(
    key: K,
    value: BookingFormValues["customer"][K],
  ) => void;
  setJourneyType: (journeyType: JourneyType) => void;
  setVehicleType: (vehicleType: VehicleType | "") => void;
  applyPrefill: (params: BookingQueryPrefill) => void;
  patchForm: (partial: Partial<BookingFormValues>) => void;
  resetForm: () => void;
  setLastSubmitted: (booking: BookingRecord | null) => void;
  setVehicleFilter: (filter: VehicleFilterId) => void;
  invalidateQuote: () => void;
  runQuote: () => Promise<void>;
  selectQuotedVehicle: (card: VehicleQuoteCard) => void;
  openBookingFlow: (step?: BookingFlowStep) => void;
  closeBookingFlow: () => void;
  cancelBooking: () => void;
  setFlowStep: (step: BookingFlowStep) => void;
  completeBooking: () => Promise<void>;
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      form: structuredClone(DEFAULT_BOOKING_VALUES),
      quote: { ...DEFAULT_QUOTE_STATE },
      lastSubmitted: null,
      selectedQuoteVehicleId: null,
      flowOpen: false,
      flowStep: "quote",
      isSubmitting: false,
      cancelled: false,
      submitFailed: false,

      setField: (key, value) =>
        set((state) => {
          const routeKeys: Array<keyof BookingFormValues> = [
            "pickupLocation",
            "dropLocation",
            "journeyType",
            "pickupDate",
            "pickupTime",
            "passengerCount",
          ];
          const shouldInvalidate = routeKeys.includes(key);
          const nextForm: BookingFormValues = {
            ...state.form,
            [key]: value,
            ...(shouldInvalidate
              ? {
                  estimatedDistanceKm: null,
                  estimatedDurationMinutes: null,
                  estimatedFareInr: null,
                }
              : null),
          };

          // Keep round-trip return fields in sync without adding Hero UI fields
          if (key === "pickupDate" && nextForm.journeyType === "round-trip" && typeof value === "string") {
            nextForm.returnDate = nextForm.returnDate || value;
          }
          if (key === "pickupTime" && nextForm.journeyType === "round-trip" && typeof value === "string") {
            nextForm.returnTime = nextForm.returnTime || value;
          }

          return {
            form: nextForm,
            quote: shouldInvalidate
              ? { ...DEFAULT_QUOTE_STATE, filter: state.quote.filter }
              : state.quote,
          };
        }),

      setCustomerField: (key, value) =>
        set((state) => ({
          form: {
            ...state.form,
            customer: { ...state.form.customer, [key]: value },
          },
        })),

      setJourneyType: (journeyType) =>
        set((state) => ({
          form: {
            ...state.form,
            journeyType,
            estimatedDistanceKm: null,
            estimatedDurationMinutes: null,
            estimatedFareInr: null,
            ...(journeyType === "one-way"
              ? { returnDate: "", returnTime: "" }
              : {
                  returnDate: state.form.returnDate || state.form.pickupDate,
                  returnTime: state.form.returnTime || state.form.pickupTime,
                }),
          },
          quote: { ...DEFAULT_QUOTE_STATE, filter: state.quote.filter },
        })),

      setVehicleType: (vehicleType) =>
        set((state) => ({
          form: { ...state.form, vehicleType },
        })),

      applyPrefill: (params) =>
        set((state) => {
          const partial = prefillFromQuery(params);
          return {
            form: {
              ...state.form,
              ...partial,
              customer: {
                ...state.form.customer,
                ...(partial.customer ?? {}),
              },
            },
          };
        }),

      patchForm: (partial) =>
        set((state) => ({
          form: {
            ...state.form,
            ...partial,
            customer: {
              ...state.form.customer,
              ...(partial.customer ?? {}),
            },
          },
        })),

      resetForm: () =>
        set({
          form: structuredClone(DEFAULT_BOOKING_VALUES),
          quote: { ...DEFAULT_QUOTE_STATE },
          selectedQuoteVehicleId: null,
          flowStep: "quote",
          cancelled: false,
          submitFailed: false,
          lastSubmitted: null,
        }),

      setLastSubmitted: (booking) => set({ lastSubmitted: booking }),

      setVehicleFilter: (filter) => {
        const { quote, form } = get();
        if (quote.status !== "ready" || !quote.route) {
          set({ quote: { ...quote, filter } });
          return;
        }
        const vehicles = vehicleService
          .matchVehicles({
            distanceKm: quote.route.distanceKm,
            journeyType: form.journeyType,
            pickupTime: form.pickupTime,
            filter,
            passengerCount: form.passengerCount,
          })
          .filter((v) => v.filterId !== "luxury");
        const cheapest = vehicles[0] ?? null;
        set({
          quote: { ...quote, filter, vehicles },
          selectedQuoteVehicleId: cheapest?.id ?? null,
          form: {
            ...form,
            ...(cheapest
              ? {
                  vehicleType: vehicleService.toBookingVehicleType(cheapest.bookingType),
                  estimatedFareInr: cheapest.fare.estimatedTotal,
                }
              : null),
          },
        });
      },

      invalidateQuote: () =>
        set((state) => ({
          quote: { ...DEFAULT_QUOTE_STATE, filter: state.quote.filter },
          form: {
            ...state.form,
            estimatedDistanceKm: null,
            estimatedDurationMinutes: null,
            estimatedFareInr: null,
          },
        })),

      runQuote: async () => {
        const { form, quote } = get();
        set({
          cancelled: false,
          submitFailed: false,
          quote: {
            ...quote,
            status: "loading",
            message: "Calculating distance…",
            route: null,
            vehicles: [],
          },
        });

        try {
          const next = await bookingEngine.quote({
            form,
            filter: quote.filter,
            onProgress: (message) => {
              set((state) => ({
                quote: { ...state.quote, status: "loading", message },
              }));
            },
          });
          const vehicles = next.vehicles.filter((v) => v.filterId !== "luxury");
          const preferred =
            vehicles.find((v) => v.id === form.vehicleType) ?? vehicles[0] ?? null;
          set({
            quote: { ...next, vehicles },
            selectedQuoteVehicleId: preferred?.id ?? null,
            form: {
              ...form,
              estimatedDistanceKm: next.route?.distanceKm ?? null,
              estimatedDurationMinutes: next.route?.durationMinutes ?? null,
              ...(preferred
                ? {
                    vehicleType: vehicleService.toBookingVehicleType(preferred.bookingType),
                    estimatedFareInr: preferred.fare.estimatedTotal,
                  }
                : { estimatedFareInr: null }),
            },
          });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Unable to calculate route estimate.";
          set({
            quote: {
              ...DEFAULT_QUOTE_STATE,
              filter: quote.filter,
              status: "error",
              message,
            },
          });
        }
      },

      selectQuotedVehicle: (card) =>
        set((state) => ({
          selectedQuoteVehicleId: card.id,
          form: {
            ...state.form,
            vehicleType: vehicleService.toBookingVehicleType(card.bookingType),
            estimatedFareInr: card.fare.estimatedTotal,
            estimatedDistanceKm: state.quote.route?.distanceKm ?? state.form.estimatedDistanceKm,
            estimatedDurationMinutes:
              state.quote.route?.durationMinutes ?? state.form.estimatedDurationMinutes,
          },
        })),

      openBookingFlow: (step = "quote") =>
        set({ flowOpen: true, flowStep: step, cancelled: false }),

      closeBookingFlow: () =>
        set({
          flowOpen: false,
          flowStep: "quote",
        }),

      cancelBooking: () =>
        set({
          flowOpen: false,
          flowStep: "quote",
          cancelled: true,
          isSubmitting: false,
          submitFailed: false,
        }),

      setFlowStep: (step) => set({ flowStep: step, cancelled: false }),

      completeBooking: async () => {
        const { form, isSubmitting } = get();
        if (isSubmitting) return;
        set({ isSubmitting: true, submitFailed: false, cancelled: false });
        try {
          const result = await bookingEngine.submit(form);
          set({
            lastSubmitted: result.booking,
            flowStep: "success",
            flowOpen: true,
            isSubmitting: false,
            submitFailed: false,
          });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Unable to complete booking right now.";
          set({
            isSubmitting: false,
            submitFailed: true,
            quote: {
              ...get().quote,
              message,
            },
          });
        }
      },
    }),
    {
      name: "tripmate-booking-draft",
      version: 6,
      partialize: (state) => ({
        form: state.form,
      }),
      migrate: () => ({
        form: structuredClone(DEFAULT_BOOKING_VALUES),
        quote: { ...DEFAULT_QUOTE_STATE },
        lastSubmitted: null,
        selectedQuoteVehicleId: null,
        flowOpen: false,
        flowStep: "quote" as const,
        isSubmitting: false,
        cancelled: false,
        submitFailed: false,
      }),
    },
  ),
);
