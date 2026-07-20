/**
 * Payment service interfaces — future-ready stubs.
 * Do not call live gateways yet.
 */

export type PaymentStatus = "unpaid" | "pending" | "paid" | "refunded" | "failed";

export interface PaymentIntentRequest {
  bookingId: string;
  bookingReference: string;
  amountInr: number;
  customerEmail: string;
  customerPhone: string;
}

export interface PaymentIntentResult {
  paymentId: string;
  status: PaymentStatus;
  checkoutUrl?: string;
}

export interface PaymentProvider {
  readonly id: "mock" | "razorpay" | "stripe" | "laravel";
  createIntent(request: PaymentIntentRequest): Promise<PaymentIntentResult>;
  getStatus(paymentId: string): Promise<PaymentStatus>;
}

const mockPaymentProvider: PaymentProvider = {
  id: "mock",
  async createIntent(request) {
    return {
      paymentId: `pay_mock_${request.bookingId}`,
      status: "unpaid",
    };
  },
  async getStatus() {
    return "unpaid";
  },
};

let activeProvider: PaymentProvider = mockPaymentProvider;

export const paymentService = {
  setProvider(provider: PaymentProvider) {
    activeProvider = provider;
  },
  createIntent(request: PaymentIntentRequest) {
    return activeProvider.createIntent(request);
  },
  getStatus(paymentId: string) {
    return activeProvider.getStatus(paymentId);
  },
  /** Future Razorpay / Stripe / Laravel adapters */
  createLaravelProvider(): PaymentProvider {
    return {
      id: "laravel",
      async createIntent() {
        throw new Error("Laravel payment provider not connected yet.");
      },
      async getStatus() {
        throw new Error("Laravel payment provider not connected yet.");
      },
    };
  },
};
