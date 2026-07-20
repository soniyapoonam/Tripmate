/**
 * Future discount / loyalty rules — placeholders only.
 */
export const discountsConfig = {
  enabled: false,
  /** Future: loyalty tiers, seasonal campaigns */
  campaigns: [] as Array<{
    id: string;
    name: string;
    discountPercent?: number;
    discountAmount?: number;
    active: boolean;
  }>,
  maxStackableCoupons: 1,
} as const;

export type DiscountsConfig = typeof discountsConfig;
