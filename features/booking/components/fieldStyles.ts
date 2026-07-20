import { cn } from "@/utils/cn";

export type BookingFieldTone = "hero" | "page";

const fieldBase =
  "w-full rounded-[14px] border px-3.5 text-sm outline-none transition-all duration-300";

export const hideNativePickerIcon =
  "[&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0";

export function bookingLabelClass(tone: BookingFieldTone) {
  return tone === "hero"
    ? "mb-1.5 block text-xs font-semibold tracking-wide text-white/80"
    : "mb-1.5 block text-xs font-semibold tracking-wide text-heading";
}

export function bookingIconClass(tone: BookingFieldTone) {
  return cn(
    "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-primary",
    tone === "hero" ? "opacity-90" : "opacity-100",
  );
}

export function bookingInputClass(tone: BookingFieldTone, hasError?: boolean) {
  return cn(
    fieldBase,
    "h-11",
    tone === "hero"
      ? "border-white/15 bg-white/10 text-white placeholder:text-white/45 focus:border-primary focus:bg-white/15 focus:shadow-glow"
      : "border-border bg-white text-heading placeholder:text-paragraph/60 focus:border-primary focus:shadow-soft",
    hasError && "border-error focus:border-error",
  );
}

export function bookingErrorClass(tone: BookingFieldTone) {
  return cn("mt-1 text-xs", tone === "hero" ? "text-primary-soft" : "text-error");
}
