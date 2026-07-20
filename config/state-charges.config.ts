/**
 * State charge / tax surcharge settings.
 * Rate cards carry per-vehicle stateTaxPercent; this holds global defaults.
 */
export const stateChargesConfig = {
  defaultPercent: 5,
  /** Future: Punjab / HP / Haryana surcharge tables */
  regions: {
    punjab: { stateTaxPercent: 5 },
    himachal: { stateTaxPercent: 5 },
    haryana: { stateTaxPercent: 5 },
    delhi: { stateTaxPercent: 5 },
  } as Record<string, { stateTaxPercent: number }>,
} as const;

export type StateChargesConfig = typeof stateChargesConfig;
