"use client";

import {
  bookingErrorClass,
  bookingInputClass,
  bookingLabelClass,
  type BookingFieldTone,
} from "@/features/booking/components/fieldStyles";

export interface PassengerSelectorProps {
  tone?: BookingFieldTone;
  value: number;
  onChange: (value: number) => void;
  error?: string;
  label?: string;
  id?: string;
  name?: string;
  min?: number;
  max?: number;
}

export function PassengerSelector({
  tone = "hero",
  value,
  onChange,
  error,
  label = "Passengers",
  id = "booking-passengers",
  name = "passengerCount",
  min = 1,
  max = 20,
}: PassengerSelectorProps) {
  return (
    <div>
      <label htmlFor={id} className={bookingLabelClass(tone)}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10);
          onChange(Number.isNaN(next) ? min : next);
        }}
        className={bookingInputClass(tone, Boolean(error))}
        aria-invalid={Boolean(error) || undefined}
      />
      {error ? <p className={bookingErrorClass(tone)}>{error}</p> : null}
    </div>
  );
}
