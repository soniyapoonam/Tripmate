import type { ReactNode } from "react";

import { SiteShell } from "@/components/layout/SiteShell";

/**
 * User dashboard shell layout.
 * Sidebar and protected routes will be added in the dashboard phase.
 */
export default function UserLayout({ children }: { children: ReactNode }) {
  return <SiteShell showWhatsApp={false}>{children}</SiteShell>;
}
