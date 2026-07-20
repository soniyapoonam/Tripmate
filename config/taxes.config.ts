/**
 * Tax configuration — applied by the fare calculator via rate cards / rules.
 */
export const taxesConfig = {
  /** Default GST / state tax percent when rate card does not override */
  defaultStateTaxPercent: 5,
  currency: "INR" as const,
  /** Future: city / state-specific tax tables from Laravel */
  byState: {} as Record<string, { stateTaxPercent: number }>,
} as const;

export type TaxesConfig = typeof taxesConfig;
