/**
 * Coupon rules — mock today; Laravel promo engine later.
 */
export type CouponRule = {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  active: boolean;
  /** Future: min fare, expiry, vehicle restrictions */
  minFareInr?: number;
};

export const couponsConfig = {
  rules: [
    { code: "TRIP10", discountPercent: 10, active: true },
    { code: "SAVE200", discountAmount: 200, active: true },
    { code: "WELCOME50", discountPercent: 5, active: true },
  ] as CouponRule[],
  resolve(code: string): CouponRule | null {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return null;
    const rule = couponsConfig.rules.find((item) => item.code === normalized && item.active);
    return rule ?? null;
  },
  /** Map for quick lookup used by fareService */
  asMap(): Record<string, { discountPercent?: number; discountAmount?: number }> {
    return Object.fromEntries(
      couponsConfig.rules
        .filter((rule) => rule.active)
        .map((rule) => [
          rule.code,
          {
            ...(rule.discountPercent != null ? { discountPercent: rule.discountPercent } : null),
            ...(rule.discountAmount != null ? { discountAmount: rule.discountAmount } : null),
          },
        ]),
    );
  },
} as const;

export type CouponsConfig = typeof couponsConfig;
