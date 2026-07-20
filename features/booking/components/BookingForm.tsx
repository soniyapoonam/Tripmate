"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { DatePicker } from "@/features/booking/components/DatePicker";
import { LocationAutocomplete } from "@/features/booking/components/LocationAutocomplete";
import { PassengerSelector } from "@/features/booking/components/PassengerSelector";
import { TimePicker } from "@/features/booking/components/TimePicker";
import { VehicleSelector } from "@/features/booking/components/VehicleSelector";
import {
  bookingErrorClass,
  bookingInputClass,
  bookingLabelClass,
  type BookingFieldTone,
} from "@/features/booking/components/fieldStyles";
import { useBookingStore } from "@/features/booking/store/useBookingStore";
import {
  BOOKING_FORM_ID,
  JOURNEY_TYPE_OPTIONS,
  validateBooking,
  type BookingFieldErrors,
  type JourneyType,
} from "@/services/booking";
import { cn } from "@/utils/cn";

export type BookingFormLayout = "compact" | "full";

export interface BookingFormProps {
  variant?: BookingFieldTone;
  layout?: BookingFormLayout;
  className?: string;
  autoFocusPickup?: boolean;
  subtitle?: string;
}

/**
 * Clean booking fields only — Check Availability opens the shared premium modal.
 */
export function BookingForm({
  variant = "hero",
  className,
  autoFocusPickup = false,
  subtitle = "Instant Quote • Safe Journey • Transparent Pricing",
}: BookingFormProps) {
  const form = useBookingStore((state) => state.form);
  const setField = useBookingStore((state) => state.setField);
  const setJourneyType = useBookingStore((state) => state.setJourneyType);
  const setVehicleType = useBookingStore((state) => state.setVehicleType);
  const runQuote = useBookingStore((state) => state.runQuote);
  const openBookingFlow = useBookingStore((state) => state.openBookingFlow);
  const quoteStatus = useBookingStore((state) => state.quote.status);

  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);

  const isHero = variant === "hero";

  const clearFeedback = () => {
    setMessage(null);
    setErrors({});
  };

  const onCheckAvailability = async (event: FormEvent) => {
    event.preventDefault();
    const pickupDropOk =
      form.pickupLocation.trim().length >= 2 &&
      form.dropLocation.trim().length >= 2 &&
      form.pickupLocation.trim().toLowerCase() !== form.dropLocation.trim().toLowerCase();

    if (!pickupDropOk) {
      setErrors({
        ...(form.pickupLocation.trim().length < 2
          ? { pickupLocation: "Pickup location is required" }
          : null),
        ...(form.dropLocation.trim().length < 2
          ? { dropLocation: "Drop location is required" }
          : form.pickupLocation.trim().toLowerCase() === form.dropLocation.trim().toLowerCase()
            ? { dropLocation: "Pickup and drop cannot be the same" }
            : null),
      });
      setMessage("Enter pickup and drop to check availability.");
      return;
    }

    const tripResult = validateBooking(form, "trip");
    if (!tripResult.success) {
      setErrors(tripResult.errors);
      setMessage("Please complete required trip fields.");
      return;
    }

    setMessage(null);
    await runQuote();
    openBookingFlow("quote");
  };

  return (
    <form
      id={BOOKING_FORM_ID}
      onSubmit={onCheckAvailability}
      className={cn("w-full", className)}
      data-booking-ready="places,routes,distance,fare,availability,laravel,payment,whatsapp,email"
      noValidate
    >
      <div className="mb-5">
        <h2 className={cn("text-2xl font-bold", isHero ? "text-white" : "text-heading")}>
          Book Your Taxi
        </h2>
        <p className={cn("mt-1.5 text-sm", isHero ? "text-white/70" : "text-paragraph")}>
          {subtitle}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <LocationAutocomplete
          tone={variant}
          kind="pickup"
          label="Pickup Location"
          value={form.pickupLocation}
          onChange={(value) => {
            clearFeedback();
            setField("pickupLocation", value);
          }}
          error={errors.pickupLocation}
          autoFocus={autoFocusPickup}
        />
        <LocationAutocomplete
          tone={variant}
          kind="drop"
          label="Drop Location"
          value={form.dropLocation}
          onChange={(value) => {
            clearFeedback();
            setField("dropLocation", value);
          }}
          error={errors.dropLocation}
        />

        <div>
          <label htmlFor="booking-trip-type" className={bookingLabelClass(variant)}>
            Journey Type
          </label>
          <select
            id="booking-trip-type"
            name="journeyType"
            value={form.journeyType}
            onChange={(event) => {
              clearFeedback();
              setJourneyType(event.target.value as JourneyType);
            }}
            className={bookingInputClass(variant, Boolean(errors.journeyType))}
          >
            {JOURNEY_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="text-heading">
                {option.label}
              </option>
            ))}
          </select>
          {errors.journeyType ? (
            <p className={bookingErrorClass(variant)}>{errors.journeyType}</p>
          ) : null}
        </div>

        <VehicleSelector
          tone={variant}
          value={form.vehicleType}
          onChange={(value) => {
            clearFeedback();
            setVehicleType(value);
          }}
          error={errors.vehicleType}
        />

        <DatePicker
          tone={variant}
          id="booking-date"
          name="pickupDate"
          label="Travel Date"
          value={form.pickupDate}
          onChange={(value) => {
            clearFeedback();
            setField("pickupDate", value);
          }}
          error={errors.pickupDate}
        />
        <TimePicker
          tone={variant}
          id="booking-time"
          name="pickupTime"
          label="Pickup Time"
          value={form.pickupTime}
          onChange={(value) => {
            clearFeedback();
            setField("pickupTime", value);
          }}
          error={errors.pickupTime}
        />

        <PassengerSelector
          tone={variant}
          value={form.passengerCount}
          onChange={(value) => {
            clearFeedback();
            setField("passengerCount", value);
          }}
          error={errors.passengerCount}
        />
        <PassengerSelector
          tone={variant}
          id="booking-luggage"
          name="luggageCount"
          label="Luggage"
          min={0}
          value={form.luggageCount}
          onChange={(value) => {
            clearFeedback();
            setField("luggageCount", value);
          }}
          error={errors.luggageCount}
        />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button
          type="submit"
          variant={isHero ? "secondary" : "outline"}
          size="sm"
          fullWidth
          className={
            isHero
              ? "border-white text-white hover:bg-white hover:text-heading"
              : "hover:bg-secondary hover:text-white"
          }
          disabled={quoteStatus === "loading"}
          isLoading={quoteStatus === "loading"}
        >
          Check Availability
        </Button>
        <Button
          type="button"
          size="sm"
          fullWidth
          className="hover:text-white"
          disabled={quoteStatus === "loading"}
          isLoading={quoteStatus === "loading"}
          onClick={onCheckAvailability}
        >
          Book Now
        </Button>
      </div>

      {message ? (
        <p
          className={cn("mt-3 text-xs", isHero ? "text-primary-soft" : "text-paragraph")}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
