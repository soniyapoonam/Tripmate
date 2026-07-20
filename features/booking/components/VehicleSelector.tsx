"use client";

import {
  bookingErrorClass,
  bookingInputClass,
  bookingLabelClass,
  type BookingFieldTone,
} from "@/features/booking/components/fieldStyles";
import { VEHICLE_TYPE_OPTIONS, type VehicleType } from "@/services/booking";
import { cn } from "@/utils/cn";

export interface VehicleSelectorProps {
  tone?: BookingFieldTone;
  value: VehicleType | "";
  onChange: (value: VehicleType | "") => void;
  error?: string;
  className?: string;
}

export function VehicleSelector({
  tone = "hero",
  value,
  onChange,
  error,
  className,
}: VehicleSelectorProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor="booking-vehicle" className={bookingLabelClass(tone)}>
        Vehicle
      </label>
      <select
        id="booking-vehicle"
        name="vehicleType"
        value={value}
        onChange={(event) => onChange(event.target.value as VehicleType | "")}
        className={bookingInputClass(tone, Boolean(error))}
        aria-invalid={Boolean(error) || undefined}
      >
        <option value="" className="text-heading">
          Select vehicle
        </option>
        {VEHICLE_TYPE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value} className="text-heading">
            {option.label}
          </option>
        ))}
      </select>
      {error ? <p className={bookingErrorClass(tone)}>{error}</p> : null}
    </div>
  );
}
