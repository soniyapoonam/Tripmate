import { apiClient } from "@/lib/api-client";

import type {
  BookingAvailabilityResult,
  BookingFareEstimate,
  BookingRecord,
  CreateBookingPayload,
  VehicleType,
} from "./booking.types";

/**
 * Low-level booking HTTP API.
 * Methods are ready for Laravel — not wired to live endpoints yet.
 */
export const bookingApi = {
  /** POST /api/bookings */
  async createBooking(payload: CreateBookingPayload): Promise<BookingRecord> {
    const { data } = await apiClient.post<BookingRecord>("/api/bookings", payload);
    return data;
  },

  /** GET /api/bookings/:id */
  async getBooking(id: string): Promise<BookingRecord> {
    const { data } = await apiClient.get<BookingRecord>(`/api/bookings/${id}`);
    return data;
  },

  /** GET /api/bookings/reference/:reference */
  async getBookingByReference(reference: string): Promise<BookingRecord> {
    const { data } = await apiClient.get<BookingRecord>(
      `/api/bookings/reference/${encodeURIComponent(reference)}`,
    );
    return data;
  },

  /** POST /api/bookings/availability — future Availability API */
  async checkAvailability(input: {
    pickupLocation: string;
    dropLocation: string;
    pickupDate: string;
    pickupTime: string;
    vehicleType: VehicleType;
  }): Promise<BookingAvailabilityResult> {
    const { data } = await apiClient.post<BookingAvailabilityResult>(
      "/api/bookings/availability",
      input,
    );
    return data;
  },

  /** POST /api/bookings/estimate — future Distance Matrix + Fare Calculator */
  async estimateFare(input: {
    pickupLocation: string;
    dropLocation: string;
    journeyType: string;
    vehicleType: VehicleType;
    couponCode?: string;
  }): Promise<BookingFareEstimate> {
    const { data } = await apiClient.post<BookingFareEstimate>("/api/bookings/estimate", input);
    return data;
  },

  /** POST /api/bookings/:id/whatsapp — future WhatsApp API */
  async sendWhatsAppConfirmation(bookingId: string): Promise<{ sent: boolean }> {
    const { data } = await apiClient.post<{ sent: boolean }>(
      `/api/bookings/${bookingId}/whatsapp`,
    );
    return data;
  },
};
