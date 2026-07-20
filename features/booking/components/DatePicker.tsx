"use client";

import { Calendar } from "lucide-react";

import {
  bookingErrorClass,
  bookingIconClass,
  bookingInputClass,
  bookingLabelClass,
  hideNativePickerIcon,
  type BookingFieldTone,
} from "@/features/booking/components/fieldStyles";
import { todayIsoDate } from "@/services/booking";
import { cn } from "@/utils/cn";

export interface DatePickerProps {
  tone?: BookingFieldTone;
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  min?: string;
}

export function DatePicker({
  tone = "hero",
  id,
  name,
  label,
  value,
  onChange,
  error,
  min = todayIsoDate(),
}: DatePickerProps) {
  return (
    <div>
      <label htmlFor={id} className={bookingLabelClass(tone)}>
        {label}
      </label>
      <div className="relative">
        <Calendar className={bookingIconClass(tone)} aria-hidden />
        <input
          id={id}
          name={name}
          type="date"
          min={min}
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
