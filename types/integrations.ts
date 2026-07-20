/**
 * Future integration contracts — placeholders only.
 * Swap mock services for these adapters later without touching UI.
 */

/** Laravel Booking API */
export interface LaravelBookingApiContract {
  createBooking(payload: unknown): Promise<unknown>;
  getBooking(id: string): Promise<unknown>;
  getBookingByReference(reference: string): Promise<unknown>;
  checkAvailability(input: unknown): Promise<unknown>;
  estimateFare(input: unknown): Promise<unknown>;
  cancelBooking(id: string): Promise<unknown>;
}

/** Google Places Autocomplete / Place Details */
export interface GooglePlacesApiContract {
  autocomplete(input: { query: string; sessionToken?: string }): Promise<unknown>;
  placeDetails(placeId: string): Promise<unknown>;
}

/** Google Routes / Distance Matrix */
export interface GoogleRoutesApiContract {
  computeRoute(input: { pickup: string; drop: string; departureAt?: string }): Promise<unknown>;
}

/** WhatsApp Business / Meta Cloud API */
export interface WhatsAppApiContract {
  sendTemplate(input: {
    to: string;
    template: string;
    variables?: Record<string, string>;
  }): Promise<unknown>;
}

/** Transactional email */
export interface EmailApiContract {
  send(input: { to: string; subject: string; html?: string; template?: string }): Promise<unknown>;
}

/** Payment gateway (Razorpay / Stripe / Laravel) */
export interface PaymentGatewayContract {
  createOrder(input: { amountInr: number; bookingReference: string }): Promise<unknown>;
  verifyPayment(input: { paymentId: string; orderId: string; signature?: string }): Promise<unknown>;
}

/** SMS provider */
export interface SmsApiContract {
  send(input: { to: string; body: string }): Promise<unknown>;
}

/** Web push / FCM */
export interface PushNotificationApiContract {
  send(input: { deviceToken: string; title: string; body: string }): Promise<unknown>;
}

export interface FutureIntegrationsRegistry {
  laravelBooking: LaravelBookingApiContract | null;
  googlePlaces: GooglePlacesApiContract | null;
  googleRoutes: GoogleRoutesApiContract | null;
  whatsapp: WhatsAppApiContract | null;
  email: EmailApiContract | null;
  payment: PaymentGatewayContract | null;
  sms: SmsApiContract | null;
  push: PushNotificationApiContract | null;
}

/** Placeholder registry — all null until wired */
export const futureIntegrations: FutureIntegrationsRegistry = {
  laravelBooking: null,
  googlePlaces: null,
  googleRoutes: null,
  whatsapp: null,
  email: null,
  payment: null,
  sms: null,
  push: null,
};
