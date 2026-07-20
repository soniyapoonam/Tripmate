/**
 * Night charge window — fare calculator reads this instead of hardcoding hours.
 */
export const nightChargesConfig = {
  /** Inclusive start hour (24h) — e.g. 22 = 10 PM */
  startHour: 22,
  /** Exclusive end hour — e.g. 5 = before 5 AM */
  endHour: 5,
  /** Fallback percent if rate card missing nightChargePercent */
  defaultPercent: 10,
  isNightPickup(pickupTime: string): boolean {
    if (!pickupTime) return false;
    const [hoursRaw] = pickupTime.split(":");
    const hours = Number.parseInt(hoursRaw ?? "", 10);
    if (Number.isNaN(hours)) return false;
    return hours >= nightChargesConfig.startHour || hours < nightChargesConfig.endHour;
  },
} as const;

export type NightChargesConfig = typeof nightChargesConfig;
