import { redirect } from "next/navigation";

import { ROUTES } from "@/constants/routes";

/** Legacy /booking → canonical /book-now */
export default function BookingRedirectPage() {
  redirect(ROUTES.bookNow);
}
