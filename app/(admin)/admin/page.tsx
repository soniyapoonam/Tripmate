import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Admin",
};

export default function AdminHomePage() {
  return (
    <PagePlaceholder
      title="Admin Dashboard"
      description="Admin route structure is ready. CMS and operations panels will be built later."
    />
  );
}
