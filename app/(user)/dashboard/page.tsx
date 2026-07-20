import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <PagePlaceholder
      title="User Dashboard"
      description="Dashboard route structure is ready. Booking management UI will be built later."
    />
  );
}
