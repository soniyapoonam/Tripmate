"use client";

import { useBookingStore } from "@/features/booking/store/useBookingStore";
import { validateBooking } from "@/services/booking";

/**
 * Customer details slice — shared across Hero /book-now / modal.
 */
export function useCustomer() {
  const customer = useBookingStore((s) => s.form.customer);
  const setCustomerField = useBookingStore((s) => s.setCustomerField);
  const form = useBookingStore((s) => s.form);

  const validate = () => validateBooking(form, "full");

  return {
    customer,
    name: customer.name,
    phone: customer.phone,
    email: customer.email,
    notes: customer.notes,
    setCustomerField,
    setName: (value: string) => setCustomerField("name", value),
    setPhone: (value: string) => setCustomerField("phone", value),
    setEmail: (value: string) => setCustomerField("email", value),
    setNotes: (value: string) => setCustomerField("notes", value),
    validate,
  };
}
