/**
 * WhatsApp notification service — future-ready stubs.
 * UI may still deep-link to CONTACT_INFO.whatsappHref until this is live.
 */

export interface WhatsAppMessageRequest {
  bookingId: string;
  bookingReference: string;
  phone: string;
  message?: string;
}

export interface WhatsAppSendResult {
  sent: boolean;
  providerMessageId?: string;
}

export interface WhatsAppProvider {
  readonly id: "mock" | "meta" | "laravel";
  sendBookingConfirmation(request: WhatsAppMessageRequest): Promise<WhatsAppSendResult>;
}

const mockWhatsAppProvider: WhatsAppProvider = {
  id: "mock",
  async sendBookingConfirmation(request) {
    console.info("[TripMate WhatsApp] Mock confirmation", request);
    return { sent: true, providerMessageId: `wa_mock_${request.bookingId}` };
  },
};

let activeProvider: WhatsAppProvider = mockWhatsAppProvider;

export const whatsappService = {
  setProvider(provider: WhatsAppProvider) {
    activeProvider = provider;
  },
  sendBookingConfirmation(request: WhatsAppMessageRequest) {
    return activeProvider.sendBookingConfirmation(request);
  },
  createLaravelProvider(): WhatsAppProvider {
    return {
      id: "laravel",
      async sendBookingConfirmation() {
        throw new Error("Laravel WhatsApp provider not connected yet.");
      },
    };
  },
};
