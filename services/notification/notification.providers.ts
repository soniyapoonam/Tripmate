import type { Notification, NotificationChannel } from "@/types/booking-domain";

export type NotificationProviderId = "mock" | "laravel";

export interface NotificationSendRequest {
  bookingId: string;
  bookingReference: string;
  channel: NotificationChannel;
  to: string;
  template?: string;
  message?: string;
}

export interface NotificationProvider {
  readonly id: NotificationProviderId;
  send(request: NotificationSendRequest): Promise<Notification>;
}

export function createLaravelNotificationProvider(): NotificationProvider {
  return {
    id: "laravel",
    async send() {
      throw new Error("Laravel notification provider not connected yet.");
    },
  };
}
