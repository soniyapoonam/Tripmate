"use client";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import {
  getJourneyLabel,
  getVehicleLabel,
  type BookingRecord,
} from "@/services/booking";

export interface BookingSuccessModalProps {
  open: boolean;
  booking: BookingRecord | null;
  onClose: () => void;
}

export function BookingSuccessModal({ open, booking, onClose }: BookingSuccessModalProps) {
  if (!booking) return null;

  const rows: Array<{ label: string; value: string }> = [
    { label: "Reference", value: booking.bookingReference },
    { label: "Status", value: booking.status },
    { label: "Pickup", value: booking.pickupLocation },
    { label: "Drop", value: booking.dropLocation },
    { label: "Vehicle", value: getVehicleLabel(booking.vehicleType) },
    { label: "Journey", value: getJourneyLabel(booking.journeyType) },
    { label: "Date", value: booking.pickupDate },
    { label: "Time", value: booking.pickupTime },
    { label: "Passengers", value: String(booking.passengerCount) },
    {
      label: "Customer",
      value: `${booking.customer.name} · ${booking.customer.phone}`,
    },
  ];

  return (
    <Modal open={open} onClose={onClose} title="Booking request received" className="max-w-md">
      <p className="mb-4 text-sm text-paragraph">
        Your TripMate booking draft is ready. Our team will confirm shortly. Payment and live API
        confirmation arrive in a later phase.
      </p>
      <dl className="mb-6 space-y-2 rounded-[16px] border border-border bg-section p-4">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3 text-sm">
            <dt className="text-paragraph">{row.label}</dt>
            <dd className="max-w-[60%] text-right font-medium break-words text-heading">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <Button type="button" fullWidth onClick={onClose}>
        Close
      </Button>
    </Modal>
  );
}
