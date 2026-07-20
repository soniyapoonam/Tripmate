"use client";

import { useEffect, useId, useState } from "react";
import { MapPin } from "lucide-react";

import {
  bookingErrorClass,
  bookingIconClass,
  bookingInputClass,
  bookingLabelClass,
  type BookingFieldTone,
} from "@/features/booking/components/fieldStyles";
import { BOOKING_PICKUP_FIELD_ID } from "@/services/booking";
import { locationService, type PlaceSuggestion } from "@/services/location";
import { cn } from "@/utils/cn";

export interface LocationAutocompleteProps {
  tone?: BookingFieldTone;
  kind: "pickup" | "drop";
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoFocus?: boolean;
  id?: string;
  placeholder?: string;
}

/**
 * Location field ready for swappable Places providers.
 * Uses locationService (mock city catalog → Google Places / ORS / Mapbox later).
 */
export function LocationAutocomplete({
  tone = "hero",
  kind,
  label,
  value,
  onChange,
  error,
  autoFocus,
  id,
  placeholder,
}: LocationAutocompleteProps) {
  const fieldId =
    id ?? (kind === "pickup" ? BOOKING_PICKUP_FIELD_ID : "booking-drop");
  const listboxId = useId();
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const next = await locationService.autocomplete({ query: value });
        if (!cancelled) {
          setSuggestions(next);
          setOpen(next.length > 0);
        }
      } catch {
        if (!cancelled) {
          setSuggestions([]);
          setOpen(false);
        }
      }
    }, 280);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [value]);

  return (
    <div className="relative min-w-0">
      <label htmlFor={fieldId} className={bookingLabelClass(tone)}>
        {label}
      </label>
      <div className="relative">
        <MapPin className={bookingIconClass(tone)} aria-hidden />
        <input
          id={fieldId}
          name={kind === "pickup" ? "pickupLocation" : "dropLocation"}
          autoComplete="off"
          autoFocus={autoFocus}
          placeholder={placeholder ?? `Enter ${kind} location`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setOpen(suggestions.length > 0)}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 150);
          }}
          className={cn(bookingInputClass(tone, Boolean(error)), "pl-10")}
          data-maps-autocomplete={kind}
          data-location-provider={locationService.getProviderId()}
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-invalid={Boolean(error) || undefined}
        />
      </div>
      {open && suggestions.length > 0 ? (
        <ul
          id={listboxId}
          role="listbox"
          className={cn(
            "absolute z-20 mt-1 max-h-48 w-full overflow-auto rounded-[14px] border py-1 shadow-large",
            tone === "hero"
              ? "border-white/20 bg-[#121a28] text-white"
              : "border-border bg-white text-heading",
          )}
        >
          {suggestions.map((suggestion) => (
            <li key={suggestion.id} role="option" aria-selected={false}>
              <button
                type="button"
                className={cn(
                  "w-full px-3 py-2 text-left text-sm transition-colors",
                  tone === "hero" ? "hover:bg-white/10" : "hover:bg-section",
                )}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(suggestion.description);
                  setOpen(false);
                }}
              >
                {suggestion.description}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {error ? <p className={bookingErrorClass(tone)}>{error}</p> : null}
    </div>
  );
}
