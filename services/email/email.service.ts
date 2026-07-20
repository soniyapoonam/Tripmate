/**
 * Email notification service — future-ready stubs.
 */

export interface EmailMessageRequest {
  bookingId: string;
  bookingReference: string;
  to: string;
  subject?: string;
  template?: "booking-confirmation" | "booking-update";
}

export interface EmailSendResult {
  sent: boolean;
  providerMessageId?: string;
}

export interface EmailProvider {
  readonly id: "mock" | "ses" | "sendgrid" | "laravel";
  sendBookingConfirmation(request: EmailMessageRequest): Promise<EmailSendResult>;
}

const mockEmailProvider: EmailProvider = {
  id: "mock",
  async sendBookingConfirmation(request) {
    console.info("[TripMate Email] Mock confirmation", request);
    return { sent: true, providerMessageId: `em_mock_${request.bookingId}` };
  },
};

let activeProvider: EmailProvider = mockEmailProvider;

export const emailService = {
  setProvider(provider: EmailProvider) {
    activeProvider = provider;
  },
  sendBookingConfirmation(request: EmailMessageRequest) {
    return activeProvider.sendBookingConfirmation(request);
  },
  createLaravelProvider(): EmailProvider {
    return {
      id: "laravel",
      async sendBookingConfirmation() {
        throw new Error("Laravel email provider not connected yet.");
      },
    };
  },
};
