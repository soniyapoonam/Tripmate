"use client";

import { Clock } from "lucide-react";

import {
  bookingErrorClass,
  bookingIconClass,
  bookingInputClass,
  bookingLabelClass,
  hideNativePickerIcon,
  type BookingFieldTone,
} from "@/features/booking/components/fieldStyles";
import { cn } from "@/utils/cn";

export interface TimePickerProps {
  tone?: BookingFieldTone;
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function TimePicker({
  tone = "hero",
  id,
  name,
  label,
  value,
  onChange,
  error,
}: TimePickerProps) {
  return (
    <div>
      <label htmlFor={id} className={bookingLabelClass(tone)}>
        {label}
      </label>
      <div className="relative">
        <Clock className={bookingIconClass(tone)} aria-hidden />
        <input
          id={id}
          name={name}
          type="time"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(bookingInputClass(tone, Boolean(error)), "relative pl-10", hideNativePickerIcon)}
          aria-invalid={Boolean(error) || undefined}
        />
      </div>
      {error ? <p className={bookingErrorClass(tone)}>{error}</p> : null}
    </div>
  );
}
