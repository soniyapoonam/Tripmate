"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Check, X } from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { VisualFrame } from "@/components/shared/VisualFrame";
import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { CONTACT_INFO } from "@/constants";
import {
  getJourneyLabel,
  getVehicleLabel,
  validateBooking,
} from "@/services/booking";
import { distanceService } from "@/services/distance";
import { fareService } from "@/services/fare";
import { cn } from "@/utils/cn";

function SummaryRow({ label, value, emphasize }: { label: string; value: string; emphasize?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 py-2.5 last:border-0">
      <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">{label}</dt>
      <dd
        className={cn(
          "max-w-[62%] text-right text-sm font-medium break-words",
          emphasize ? "text-primary-soft" : "text-white",
        )}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

/**
 * Premium multi-step booking modal — quote → customer → success.
 * Shared by Homepage and /book-now. Never rendered inside the Hero layout flow.
 */
export function BookingFlowModal() {
  const flowOpen = useBookingStore((s) => s.flowOpen);
  const flowStep = useBookingStore((s) => s.flowStep);
  const form = useBookingStore((s) => s.form);
  const quote = useBookingStore((s) => s.quote);
  const selectedQuoteVehicleId = useBookingStore((s) => s.selectedQuoteVehicleId);
  const lastSubmitted = useBookingStore((s) => s.lastSubmitted);
  const closeBookingFlow = useBookingStore((s) => s.closeBookingFlow);
  const setFlowStep = useBookingStore((s) => s.setFlowStep);
  const selectQuotedVehicle = useBookingStore((s) => s.selectQuotedVehicle);
  const setCustomerField = useBookingStore((s) => s.setCustomerField);
  const completeBooking = useBookingStore((s) => s.completeBooking);
  const isSubmitting = useBookingStore((s) => s.isSubmitting);
  const setVehicleFilter = useBookingStore((s) => s.setVehicleFilter);

  const [customerErrors, setCustomerErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!flowOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBookingFlow();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [flowOpen, closeBookingFlow]);

  const vehicles = useMemo(
    () => quote.vehicles.filter((v) => v.filterId !== "luxury"),
    [quote.vehicles],
  );

  const distance =
    form.estimatedDistanceKm != null
      ? distanceService.formatDistance(form.estimatedDistanceKm)
      : quote.status === "loading"
        ? "Calculating…"
        : "—";
  const travelTime =
    form.estimatedDurationMinutes != null
      ? distanceService.formatDuration(form.estimatedDurationMinutes)
      : quote.status === "loading"
        ? "Calculating…"
        : "—";
  const fare =
    form.estimatedFareInr != null
      ? fareService.formatInr(form.estimatedFareInr)
      : quote.status === "loading"
        ? "Calculating…"
        : "—";

  const onBookNow = async () => {
    const result = validateBooking(form, "full");
    if (!result.success) {
      const next: Record<string, string> = {};
      if (result.errors["customer.name"]) next.name = result.errors["customer.name"];
      if (result.errors["customer.phone"]) next.phone = result.errors["customer.phone"];
      if (result.errors["customer.email"]) next.email = result.errors["customer.email"];
      setCustomerErrors(next);
      return;
    }
    setCustomerErrors({});
    await completeBooking();
  };

  const customerValid = useMemo(() => {
    const nameOk = form.customer.name.trim().length >= 2;
    const phoneOk = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/.test(form.customer.phone.replace(/\s+/g, ""));
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer.email.trim());
    return nameOk && phoneOk && emailOk;
  }, [form.customer]);

  return (
    <AnimatePresence>
      {flowOpen ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6" role="presentation">
          <motion.button
            type="button"
            aria-label="Close booking dialog"
            className="absolute inset-0 bg-[#0b1220]/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBookingFlow}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="TripMate booking"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative z-10 flex max-h-[90vh] w-[95%] flex-col overflow-hidden rounded-[24px] border border-white/20 shadow-large sm:w-[90%] lg:max-w-[950px]",
              "bg-[rgba(18,26,40,0.92)] backdrop-blur-[20px]",
            )}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-primary-soft uppercase">
                  {flowStep === "quote"
                    ? "Step 1 · Quote"
                    : flowStep === "customer"
                      ? "Step 2 · Details"
                      : "Booking Confirmed"}
                </p>
                <h2 className="text-lg font-bold text-white sm:text-xl">
                  {flowStep === "success" ? "You're all set" : "Complete your booking"}
                </h2>
              </div>
              <IconButton
                label="Close"
                icon={<X className="size-5" />}
                onClick={closeBookingFlow}
                className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              />
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              {flowStep === "quote" ? (
                <div className="space-y-6">
                  <section>
                    <h3 className="mb-3 text-sm font-bold tracking-wide text-primary-soft uppercase">
                      Trip Summary
                    </h3>
                    <dl className="rounded-[16px] border border-white/10 bg-white/5 px-4">
                      <SummaryRow label="Pickup" value={form.pickupLocation} />
                      <SummaryRow label="Destination" value={form.dropLocation} />
                      <SummaryRow label="Journey Type" value={getJourneyLabel(form.journeyType)} />
                      <SummaryRow label="Passengers" value={String(form.passengerCount)} />
                      <SummaryRow label="Vehicle Type" value={getVehicleLabel(form.vehicleType)} />
                      <SummaryRow label="Distance" value={distance} />
                      <SummaryRow label="Duration" value={travelTime} />
                      <SummaryRow label="Estimated Fare" value={fare} emphasize />
                      <div className="flex items-start justify-between gap-4 py-2.5">
                        <dt className="text-xs font-semibold tracking-wide text-white/55 uppercase">
                          Availability
                        </dt>
                        <dd
                          className={cn(
                            "inline-flex items-center gap-1.5 text-sm font-semibold",
                            quote.status === "ready" ? "text-success" : "text-white",
                          )}
                        >
                          {quote.status === "ready" ? (
                            <BadgeCheck className="size-4" aria-hidden />
                          ) : null}
                          {quote.status === "ready"
                            ? "Available"
                            : quote.status === "loading"
                              ? "Checking…"
                              : quote.status === "error"
                                ? quote.message || "Unavailable"
                                : "Pending"}
                        </dd>
                      </div>
                    </dl>
                  </section>

                  <section>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold tracking-wide text-primary-soft uppercase">
                        Available Vehicles
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            ["all", "All"],
                            ["sedan", "Sedan"],
                            ["dzire", "Dzire"],
                            ["ertiga", "Ertiga"],
                            ["suv", "SUV"],
                            ["innova-crysta", "Innova"],
                          ] as const
                        ).map(([id, label]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setVehicleFilter(id)}
                            className={cn(
                              "rounded-full border px-3 py-1 text-xs font-semibold transition-all",
                              quote.filter === id
                                ? "border-primary bg-primary text-white"
                                : "border-white/20 bg-white/5 text-white/80 hover:border-primary/50",
                            )}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {quote.status === "loading" ? (
                      <p className="text-sm text-white/70">Calculating vehicle fares…</p>
                    ) : vehicles.length === 0 ? (
                      <p className="text-sm text-white/70">
                        No vehicles available for this trip yet. Adjust filters or try again.
                      </p>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {vehicles.map((vehicle) => {
                          const selected = selectedQuoteVehicleId === vehicle.id;
                          return (
                            <article
                              key={vehicle.id}
                              className={cn(
                                "overflow-hidden rounded-[20px] border border-white/15 bg-white/5",
                                selected && "border-primary shadow-glow",
                              )}
                            >
                              <VisualFrame
                                image={vehicle.image}
                                className="min-h-[120px] rounded-none"
                              />
                              <div className="space-y-3 p-4">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-lg font-semibold text-white">{vehicle.name}</h4>
                                  {selected ? (
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                                      <Check className="size-3.5" aria-hidden /> Selected
                                    </span>
                                  ) : null}
                                </div>
                                <p className="text-xs text-white/70">
                                  {vehicle.passengerCapacity} seats · {vehicle.luggageCapacity} bags
                                  · {vehicle.ac ? "AC" : "Non-AC"}
                                </p>
                                <p className="text-base font-bold text-primary-soft">
                                  Est. {fareService.formatInr(vehicle.fare.estimatedTotal)}
                                </p>
                                <Button
                                  type="button"
                                  size="sm"
                                  fullWidth
                                  variant={selected ? "primary" : "secondary"}
                                  className={
                                    selected
                                      ? "hover:text-white"
                                      : "border-white text-white hover:bg-white hover:text-heading"
                                  }
                                  onClick={() => selectQuotedVehicle(vehicle)}
                                >
                                  {selected ? "Selected" : "Select Vehicle"}
                                </Button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}

                    <div className="mt-5">
                      <Button
                        type="button"
                        size="sm"
                        fullWidth
                        className="hover:text-white"
                        disabled={!selectedQuoteVehicleId || quote.status !== "ready"}
                        onClick={() => setFlowStep("customer")}
                      >
                        Continue
                      </Button>
                    </div>
                  </section>
                </div>
              ) : null}

              {flowStep === "customer" ? (
                <div className="mx-auto max-w-lg space-y-4">
                  <button
                    type="button"
                    className="text-sm font-semibold text-primary-soft hover:underline"
                    onClick={() => setFlowStep("quote")}
                  >
                    ← Back to vehicles
                  </button>
                  <h3 className="text-sm font-bold tracking-wide text-primary-soft uppercase">
                    Customer Details
                  </h3>
                  <div>
                    <label htmlFor="flow-name" className="mb-1.5 block text-xs font-semibold text-white/80">
                      Customer Name
                    </label>
                    <input
                      id="flow-name"
                      value={form.customer.name}
                      onChange={(e) => setCustomerField("name", e.target.value)}
                      className="h-11 w-full rounded-[14px] border border-white/15 bg-white/10 px-3.5 text-sm text-white outline-none placeholder:text-white/45 focus:border-primary"
                      placeholder="Full name"
                    />
                    {customerErrors.name ? (
                      <p className="mt-1 text-xs text-primary-soft">{customerErrors.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="flow-phone" className="mb-1.5 block text-xs font-semibold text-white/80">
                      Mobile Number
                    </label>
                    <input
                      id="flow-phone"
                      type="tel"
                      value={form.customer.phone}
                      onChange={(e) => setCustomerField("phone", e.target.value)}
                      className="h-11 w-full rounded-[14px] border border-white/15 bg-white/10 px-3.5 text-sm text-white outline-none placeholder:text-white/45 focus:border-primary"
                      placeholder="Indian mobile number"
                    />
                    {customerErrors.phone ? (
                      <p className="mt-1 text-xs text-primary-soft">{customerErrors.phone}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="flow-email" className="mb-1.5 block text-xs font-semibold text-white/80">
                      Email
                    </label>
                    <input
                      id="flow-email"
                      type="email"
                      value={form.customer.email}
                      onChange={(e) => setCustomerField("email", e.target.value)}
                      className="h-11 w-full rounded-[14px] border border-white/15 bg-white/10 px-3.5 text-sm text-white outline-none placeholder:text-white/45 focus:border-primary"
                      placeholder="you@example.com"
                    />
                    {customerErrors.email ? (
                      <p className="mt-1 text-xs text-primary-soft">{customerErrors.email}</p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="flow-notes" className="mb-1.5 block text-xs font-semibold text-white/80">
                      Special Instructions
                    </label>
                    <textarea
                      id="flow-notes"
                      rows={3}
                      value={form.customer.notes}
                      onChange={(e) => setCustomerField("notes", e.target.value)}
                      className="min-h-[88px] w-full resize-y rounded-[14px] border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-white/45 focus:border-primary"
                      placeholder="Flight number, landmark, notes…"
                    />
                  </div>
                  <Button
                    type="button"
                    fullWidth
                    disabled={!customerValid || isSubmitting}
                    isLoading={isSubmitting}
                    className="hover:text-white"
                    onClick={onBookNow}
                  >
                    Book Now
                  </Button>
                </div>
              ) : null}

              {flowStep === "success" && lastSubmitted ? (
                <div className="mx-auto max-w-lg space-y-5 text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-success/20 text-success">
                    <BadgeCheck className="size-8" aria-hidden />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Booking ID</p>
                    <p className="mt-1 text-2xl font-bold text-primary-soft">
                      {lastSubmitted.bookingReference}
                    </p>
                  </div>
                  <section>
                    <h3 className="mb-3 text-left text-sm font-semibold tracking-wide text-white/80 uppercase">
                      Trip Summary
                    </h3>
                    <dl className="rounded-[16px] border border-white/10 bg-white/5 px-4 text-left">
                      <SummaryRow label="Pickup" value={lastSubmitted.pickupLocation} />
                      <SummaryRow label="Destination" value={lastSubmitted.dropLocation} />
                      <SummaryRow
                        label="Selected Vehicle"
                        value={getVehicleLabel(lastSubmitted.vehicleType)}
                      />
                      <SummaryRow
                        label="Estimated Fare"
                        value={
                          lastSubmitted.estimatedFareInr != null
                            ? fareService.formatInr(lastSubmitted.estimatedFareInr)
                            : "—"
                        }
                        emphasize
                      />
                    </dl>
                  </section>
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <ButtonLink href={CONTACT_INFO.whatsappHref}>WhatsApp</ButtonLink>
                    <Button
                      type="button"
                      variant="secondary"
                      className="border-white text-white hover:bg-white hover:text-heading"
                      onClick={closeBookingFlow}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

