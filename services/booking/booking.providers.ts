import type {
  BookingFormValues,
  BookingQueryPrefill,
  CreateBookingPayload,
  MockBookingSubmitResult,
} from "./booking.types";

export type BookingProviderId = "mock" | "laravel";

export interface BookingProvider {
  readonly id: BookingProviderId;
  submit(values: BookingFormValues): Promise<MockBookingSubmitResult>;
  toPayload(values: BookingFormValues): CreateBookingPayload;
  generateReference(date?: Date): string;
  generateId(): string;
  prefillFromQuery(params: BookingQueryPrefill): Partial<BookingFormValues>;
}

export function createLaravelBookingProvider(): BookingProvider {
  return {
    id: "laravel",
    async submit() {
      throw new Error("Laravel booking provider not connected yet.");
    },
    toPayload() {
      throw new Error("Laravel booking provider not connected yet.");
    },
    generateReference() {
      throw new Error("Laravel booking provider not connected yet.");
    },
    generateId() {
      throw new Error("Laravel booking provider not connected yet.");
    },
    prefillFromQuery() {
      throw new Error("Laravel booking provider not connected yet.");
    },
  };
}
