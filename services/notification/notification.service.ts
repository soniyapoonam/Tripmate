import { emailService } from "@/services/email";
import { whatsappService } from "@/services/whatsapp";
import type { Notification } from "@/types/booking-domain";
import type {
  NotificationProvider,
  NotificationSendRequest,
} from "./notification.providers";

export type { NotificationSendRequest } from "./notification.providers";

async function sendViaMockChannels(request: NotificationSendRequest): Promise<Notification> {
  const createdAt = new Date().toISOString();
  const id = `ntf_${request.channel}_${request.bookingId}`;

  if (request.channel === "whatsapp") {
    const result = await whatsappService.sendBookingConfirmation({
      bookingId: request.bookingId,
      bookingReference: request.bookingReference,
      phone: request.to,
      message: request.message,
    });
    return {
      id,
      bookingId: request.bookingId,
      bookingReference: request.bookingReference,
      channel: "whatsapp",
      status: result.sent ? "sent" : "failed",
      to: request.to,
      template: request.template,
      createdAt,
      providerMessageId: result.providerMessageId,
    };
  }

  if (request.channel === "email") {
    const result = await emailService.sendBookingConfirmation({
      bookingId: request.bookingId,
      bookingReference: request.bookingReference,
      to: request.to,
      template:
        (request.template as "booking-confirmation" | "booking-update") || "booking-confirmation",
    });
    return {
      id,
      bookingId: request.bookingId,
      bookingReference: request.bookingReference,
      channel: "email",
      status: result.sent ? "sent" : "failed",
      to: request.to,
      template: request.template,
      createdAt,
      providerMessageId: result.providerMessageId,
    };
  }

  if (request.channel === "sms") {
    console.info("[TripMate SMS] Mock placeholder — not connected", request);
    return {
      id,
      bookingId: request.bookingId,
      bookingReference: request.bookingReference,
      channel: "sms",
      status: "skipped",
      to: request.to,
      template: request.template,
      createdAt,
    };
  }

  console.info("[TripMate Push] Mock placeholder — not connected", request);
  return {
    id,
    bookingId: request.bookingId,
    bookingReference: request.bookingReference,
    channel: "push",
    status: "skipped",
    to: request.to,
    template: request.template,
    createdAt,
  };
}

export const mockNotificationProvider: NotificationProvider = {
  id: "mock",
  send: sendViaMockChannels,
};

let activeProvider: NotificationProvider = mockNotificationProvider;

/**
 * Unified notification service — mock today.
 * Swap NotificationProvider for Laravel / Meta later.
 */
export const notificationService = {
  getProviderId() {
    return activeProvider.id;
  },

  setProvider(provider: NotificationProvider) {
    activeProvider = provider;
  },

  send(request: NotificationSendRequest): Promise<Notification> {
    return activeProvider.send(request);
  },

  async sendBookingNotifications(input: {
    bookingId: string;
    bookingReference: string;
    phone: string;
    email: string;
  }): Promise<Notification[]> {
    const [whatsapp, email] = await Promise.all([
      notificationService.send({
        ...input,
        channel: "whatsapp",
        to: input.phone,
        template: "booking-confirmation",
      }),
      notificationService.send({
        ...input,
        channel: "email",
        to: input.email,
        template: "booking-confirmation",
      }),
    ]);
    return [whatsapp, email];
  },
};
